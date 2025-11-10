import Article from '../models/Article.js'
import asyncHandler from '../utils/asyncHandler.js'
import { validateArticle } from '../utils/validators.js'
import { summarizeContent } from '../services/llmService.js'

export const createArticle = asyncHandler(async (req, res) => {
  const { error, tags } = validateArticle(req.body)
  if (error) {
    return res.status(400).json({ success: false, message: error })
  }
  const article = await Article.create({
    title: req.body.title,
    content: req.body.content,
    tags,
    createdBy: req.user.id
  })
  res.status(201).json({ success: true, data: article })
})

export const getArticles = asyncHandler(async (req, res) => {
  const { q, tags, page = 1, limit = 10, sort = 'createdAt:-1' } = req.query
  const filter = {}
  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: 'i' } },
      { content: { $regex: q, $options: 'i' } }
    ]
  }
  if (tags) {
    const tagList = tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
    if (tagList.length) {
      filter.tags = { $in: tagList }
    }
  }

  const [sortField, sortOrder] = sort.split(':')
  const sortOptions = { [sortField || 'createdAt']: sortOrder === '1' ? 1 : -1 }

  const currentPage = Number(page) || 1
  const perPage = Math.min(Number(limit) || 10, 100)

  const [items, total] = await Promise.all([
    Article.find(filter)
      .populate('createdBy', 'name email role')
      .sort(sortOptions)
      .skip((currentPage - 1) * perPage)
      .limit(perPage),
    Article.countDocuments(filter)
  ])

  res.json({
    success: true,
    data: items,
    meta: {
      total,
      page: currentPage,
      limit: perPage,
      pages: Math.ceil(total / perPage)
    }
  })
})

export const getArticleById = asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id).populate('createdBy', 'name email role')
  if (!article) {
    return res.status(404).json({ success: false, message: 'Article not found' })
  }
  res.json({ success: true, data: article })
})

export const updateArticle = asyncHandler(async (req, res) => {
  const { error, tags } = validateArticle(req.body)
  if (error) {
    return res.status(400).json({ success: false, message: error })
  }
  const updateData = {
    title: req.body.title,
    content: req.body.content,
    tags
  }

  const article = await Article.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true
  }).populate('createdBy', 'name email role')

  if (!article) {
    return res.status(404).json({ success: false, message: 'Article not found' })
  }

  res.json({ success: true, data: article })
})

export const deleteArticle = asyncHandler(async (req, res) => {
  const article = await Article.findByIdAndDelete(req.params.id)
  if (!article) {
    return res.status(404).json({ success: false, message: 'Article not found' })
  }
  res.json({ success: true, message: 'Article deleted' })
})

export const summarizeArticle = asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id)
  if (!article) {
    return res.status(404).json({ success: false, message: 'Article not found' })
  }
  const summary = await summarizeContent(article.content)
  article.summary = summary
  await article.save()
  res.json({ success: true, data: { summary } })
})

