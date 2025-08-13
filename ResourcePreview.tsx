import { ExternalLink, Copy, Edit, Trash2, Star } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { toast } from 'sonner@2.0.3'

interface Resource {
  id: string
  title: string
  description: string
  category: 'workflows' | 'ai-tools' | 'builders' | 'operations'
  tags: string[]
  url: string
  featured?: boolean
}

interface ResourcePreviewProps {
  resource: Resource
  onEdit: (resource: Resource) => void
  onDelete: (id: string) => void
  getTagColor: (tag: string) => string
}

export function ResourcePreview({ resource, onEdit, onDelete, getTagColor }: ResourcePreviewProps) {
  const handleCopyLink = () => {
    navigator.clipboard.writeText(resource.url)
    toast(`Copied "${resource.title}" link to clipboard`)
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
    <Card className="w-80 shadow-xl border-border bg-card/95 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            {resource.title}
            {resource.featured && (
              <Star className="w-3 h-3 text-amber-500 fill-current" />
            )}
          </CardTitle>
          <Badge className={`text-xs border ${getCategoryColor(resource.category)}`}>
            {resource.category}
          </Badge>
        </div>
        <CardDescription className="text-sm leading-relaxed">
          {resource.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="pt-0 space-y-4">
        {/* All Tags */}
        <div className="flex flex-wrap gap-1">
          {resource.tags.map(tag => (
            <Badge 
              key={tag} 
              className={`text-xs border-0 ${getTagColor(tag)}`}
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* URL Preview */}
        <div className="p-2 bg-muted/50 rounded-md border border-border">
          <p className="text-xs text-muted-foreground truncate">{resource.url}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button 
            size="sm" 
            className="flex-1"
            onClick={() => window.open(resource.url, '_blank')}
          >
            <ExternalLink className="w-3 h-3 mr-1" />
            Open
          </Button>
          <Button 
            size="sm" 
            variant="outline"
            onClick={handleCopyLink}
          >
            <Copy className="w-3 h-3" />
          </Button>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => onEdit(resource)}
          >
            <Edit className="w-3 h-3" />
          </Button>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => onDelete(resource.id)}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}