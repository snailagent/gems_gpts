'use client'

import { useState, useMemo, useEffect } from 'react'
import { Search, Moon, Sun, ExternalLink, Copy, Star, Stars, Plus, Edit, Trash2, Eye } from 'lucide-react'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { Badge } from './components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog'
import { toast } from 'sonner@2.0.3'
import { ResourcePreview } from './components/ResourcePreview'
import { ResourceModal } from './components/ResourceModal'

interface Resource {
  id: string
  title: string
  description: string
  category: 'workflows' | 'ai-tools' | 'builders' | 'operations'
  tags: string[]
  url: string
  featured?: boolean
}

const initialResources: Resource[] = [
  {
    id: '1',
    title: 'Data Analysis Assistant',
    description: 'AI-powered data visualization and analysis workflow for complex datasets',
    category: 'ai-tools',
    tags: ['Gemini', 'Analysis', 'Data'],
    url: 'https://gemini.google.com/app/4dd736837fd121d3',
    featured: true
  },
  {
    id: '2',
    title: 'Strategic Planning Hub',
    description: 'Comprehensive workflow for strategic business planning and execution tracking',
    category: 'ai-tools',
    tags: ['Gemini', 'Strategy', 'Planning'],
    url: 'https://gemini.google.com/app/a383e500f9c8b43a'
  },
  {
    id: '3',
    title: 'Product Development Chat',
    description: 'ChatGPT conversation focused on product development methodologies',
    category: 'workflows',
    tags: ['ChatGPT', 'Product', 'Development'],
    url: 'https://chatgpt.com/c/6888e844-7ae0-832a-ae1e-986ec7465189'
  },
  {
    id: '4',
    title: 'Process Optimization',
    description: 'Gemini app for streamlining business processes and workflow optimization',
    category: 'operations',
    tags: ['Gemini', 'Process', 'Optimization'],
    url: 'https://gemini.google.com/app/e4c1ec3c1f7f200e',
    featured: true
  },
  {
    id: '5',
    title: 'Aura Interface Builder',
    description: 'Visual interface builder for creating custom operational dashboards',
    category: 'builders',
    tags: ['Aura', 'UI', 'Builder'],
    url: 'https://aura.build/editor/0be5301f-6482-4771-80c8-df5ea1e18345'
  },
  {
    id: '6',
    title: 'Automation Workflow',
    description: 'Advanced automation scripts and workflow templates for operations',
    category: 'workflows',
    tags: ['Gemini', 'Automation', 'Scripts'],
    url: 'https://gemini.google.com/app/d15d91914054ca1f'
  },
  {
    id: '7',
    title: 'Analytics Pipeline',
    description: 'End-to-end analytics pipeline setup and monitoring dashboard',
    category: 'operations',
    tags: ['Gemini', 'Analytics', 'Pipeline'],
    url: 'https://gemini.google.com/app/c9735e1561429903'
  },
  {
    id: '8',
    title: 'Custom Operations Gem',
    description: 'Specialized Gemini gem for operational excellence and monitoring',
    category: 'ai-tools',
    tags: ['Gemini', 'Gem', 'Operations'],
    url: 'https://gemini.google.com/gem/673b0ec2798a'
  },
  {
    id: '9',
    title: 'V0 Design System',
    description: 'Rapid prototyping and design system development with V0',
    category: 'builders',
    tags: ['V0', 'Design', 'Prototyping'],
    url: 'https://v0.dev/chat/lhcrm-TR6gYTNzu5o'
  },
  {
    id: '10',
    title: 'Lighthouse Insights',
    description: 'Interactive dashboard for user behavior analysis and insights',
    category: 'operations',
    tags: ['Lovable', 'Analytics', 'Insights'],
    url: 'https://preview--lighthouse-interaction-insights.lovable.app/',
    featured: true
  },
  {
    id: '11',
    title: 'Analyze & Visualize GPT',
    description: 'Custom GPT for advanced data analysis and visualization workflows',
    category: 'ai-tools',
    tags: ['ChatGPT', 'Analysis', 'Visualization'],
    url: 'https://chatgpt.com/g/g-6875a0b0c29481919710966fde55b86f-analyze-visualize/c/689bbd6b-6e24-8323-a588-e177fc0d782b'
  },
  {
    id: '12',
    title: 'Ops Co-Pilot GPT',
    description: 'Operations-focused AI assistant for workflow optimization and management',
    category: 'ai-tools',
    tags: ['ChatGPT', 'Operations', 'AI Assistant'],
    url: 'https://chatgpt.com/g/g-68801c4896248191957606a55298fce0-ops-co-pilot?model=gpt-4o',
    featured: true
  }
]

export default function App() {
  const [isDark, setIsDark] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [resources, setResources] = useState<Resource[]>(initialResources)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingResource, setEditingResource] = useState<Resource | undefined>()
  const [previewResource, setPreviewResource] = useState<Resource | null>(null)

  // Color mapping for tags
  const tagColors = [
    'tag-blue', 'tag-green', 'tag-purple', 'tag-orange', 
    'tag-pink', 'tag-indigo', 'tag-teal', 'tag-amber'
  ]

  const getTagColor = (tag: string) => {
    const index = tag.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return tagColors[index % tagColors.length]
  }

  const categories = useMemo(() => [
    { id: 'all', label: 'All', count: resources.length },
    { id: 'workflows', label: 'Workflows', count: resources.filter(r => r.category === 'workflows').length },
    { id: 'ai-tools', label: 'AI Tools', count: resources.filter(r => r.category === 'ai-tools').length },
    { id: 'builders', label: 'Builders', count: resources.filter(r => r.category === 'builders').length },
    { id: 'operations', label: 'Operations', count: resources.filter(r => r.category === 'operations').length }
  ], [resources])

  // Get all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>()
    resources.forEach(resource => {
      resource.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  }, [resources])

  // Filter resources based on search, category, and tags
  const filteredResources = useMemo(() => {
    return resources.filter(resource => {
      const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      
      const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory
      
      const matchesTags = selectedTags.length === 0 || 
                         selectedTags.every(tag => resource.tags.includes(tag))
      
      return matchesSearch && matchesCategory && matchesTags
    })
  }, [searchQuery, selectedCategory, selectedTags, resources])

  // Toggle dark mode
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  const handleCopyLink = (url: string, title: string) => {
    navigator.clipboard.writeText(url)
    toast(`Copied "${title}" link to clipboard`)
  }

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const handleSaveResource = (resourceData: Omit<Resource, 'id'> & { id?: string }) => {
    if (resourceData.id) {
      // Edit existing
      setResources(prev => 
        prev.map(r => r.id === resourceData.id ? { ...resourceData, id: resourceData.id } : r)
      )
      toast('Resource updated successfully')
    } else {
      // Add new
      const newResource = {
        ...resourceData,
        id: Date.now().toString()
      }
      setResources(prev => [newResource, ...prev])
      toast('Resource added successfully')
    }
    setEditingResource(undefined)
  }

  const handleDeleteResource = (id: string) => {
    setResources(prev => prev.filter(r => r.id !== id))
    toast('Resource deleted successfully')
    setPreviewResource(null)
  }

  const handleEditResource = (resource: Resource) => {
    setEditingResource(resource)
    setIsModalOpen(true)
    setPreviewResource(null)
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      'workflows': 'bg-blue-50 text-blue-700 border-blue-200',
      'ai-tools': 'bg-purple-50 text-purple-700 border-purple-200',
      'builders': 'bg-green-50 text-green-700 border-green-200',
      'operations': 'bg-orange-50 text-orange-700 border-orange-200'
    }
    const darkColors = {
      'workflows': 'dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/30',
      'ai-tools': 'dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-500/30',
      'builders': 'dark:bg-green-500/20 dark:text-green-300 dark:border-green-500/30',
      'operations': 'dark:bg-orange-500/20 dark:text-orange-300 dark:border-orange-500/30'
    }
    return `${colors[category as keyof typeof colors] || 'bg-gray-50 text-gray-700 border-gray-200'} ${darkColors[category as keyof typeof darkColors] || 'dark:bg-gray-500/20 dark:text-gray-300 dark:border-gray-500/30'}`
  }

  return (
    <div className="min-h-screen bg-background tool-bg">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            {/* Logo and Title */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-sm">
                  <Stars className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-semibold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent dark:from-blue-300 dark:to-blue-500">
                  Lupo Labs
                </h1>
                <p className="text-sm text-muted-foreground">Operations & AI Resource Hub</p>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-72 border-border focus:border-primary bg-background"
                />
              </div>
              <Button
                onClick={() => {
                  setEditingResource(undefined)
                  setIsModalOpen(true)
                }}
                className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Resource
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDark(!isDark)}
                className="shrink-0"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map(category => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className="h-10 px-4"
            >
              {category.label}
              <Badge variant="secondary" className="ml-2 text-xs bg-white/20 dark:bg-black/20">
                {category.count}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Active Tag Filters */}
        {selectedTags.length > 0 && (
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {selectedTags.map(tag => (
                <Badge
                  key={tag}
                  className={`cursor-pointer border-0 ${getTagColor(tag)}`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag} ×
                </Badge>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedTags([])}
                className="h-7 px-3 text-xs"
              >
                Clear filters
              </Button>
            </div>
          </div>
        )}

        {/* Results Summary */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'} found
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {resources.filter(r => r.featured).length} featured
              </span>
            </div>
          </div>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredResources.map(resource => (
            <Card key={resource.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border hover:border-primary/20 bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <CardTitle className="text-base leading-tight flex items-center gap-2">
                    {resource.title}
                    {resource.featured && (
                      <Star className="w-3 h-3 text-amber-500 fill-current" />
                    )}
                  </CardTitle>
                  <Badge 
                    className={`text-xs border ${getCategoryColor(resource.category)}`}
                  >
                    {resource.category}
                  </Badge>
                </div>
                <CardDescription className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {resource.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0 space-y-4">
                {/* Minimal Tags - Only show first 2 */}
                <div className="flex gap-1.5">
                  {resource.tags.slice(0, 2).map(tag => (
                    <Badge 
                      key={tag} 
                      className={`text-xs cursor-pointer border-0 transition-colors ${getTagColor(tag)}`}
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                    </Badge>
                  ))}
                  {resource.tags.length > 2 && (
                    <span className="text-xs text-muted-foreground self-center font-medium">
                      +{resource.tags.length - 2}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600"
                    onClick={() => window.open(resource.url, '_blank')}
                  >
                    <ExternalLink className="w-3 h-3 mr-1" />
                    Open
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="border-border hover:border-primary/50 hover:bg-muted"
                    onClick={() => handleCopyLink(resource.url, resource.title)}
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-border hover:border-primary/50 hover:bg-muted"
                        onClick={() => setPreviewResource(resource)}
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="p-0 border-0 bg-transparent shadow-none max-w-fit">
                      <DialogHeader className="sr-only">
                        <DialogTitle>Resource Preview</DialogTitle>
                        <DialogDescription>
                          Preview and manage resource details for {resource.title}
                        </DialogDescription>
                      </DialogHeader>
                      <ResourcePreview
                        resource={resource}
                        onEdit={handleEditResource}
                        onDelete={handleDeleteResource}
                        getTagColor={getTagColor}
                      />
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredResources.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl gradient-bg-subtle flex items-center justify-center">
              <Search className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-medium mb-3">No resources found</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Try adjusting your search terms or filters, or add a new resource to get started.
            </p>
            <div className="flex gap-3 justify-center">
              <Button
                variant="outline"
                className="border-border hover:border-primary/50"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                  setSelectedTags([])
                }}
              >
                Clear all filters
              </Button>
              <Button
                onClick={() => {
                  setEditingResource(undefined)
                  setIsModalOpen(true)
                }}
                className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Resource
              </Button>
            </div>
          </div>
        )}

        {/* Quick Tag Filter */}
        {selectedTags.length === 0 && allTags.length > 0 && filteredResources.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border">
            <h3 className="text-sm font-medium mb-4 text-muted-foreground">Popular tags:</h3>
            <div className="flex flex-wrap gap-2">
              {allTags.slice(0, 12).map(tag => (
                <Badge
                  key={tag}
                  className={`cursor-pointer border-0 transition-all hover:scale-105 ${getTagColor(tag)}`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Add/Edit Modal */}
      <ResourceModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingResource(undefined)
        }}
        resource={editingResource}
        onSave={handleSaveResource}
        allTags={allTags}
      />
    </div>
  )
}