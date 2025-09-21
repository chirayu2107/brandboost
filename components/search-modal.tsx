"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Search, X, ExternalLink } from "lucide-react"
import Link from "next/link"

interface SearchResult {
  title: string
  description: string
  url: string
}

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [aiSuggestion, setAiSuggestion] = useState("")

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      setAiSuggestion("")
      return
    }

    setLoading(true)
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      })

      const data = await response.json()
      setResults(data.results || [])
      setAiSuggestion(data.aiSuggestion || "")
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      handleSearch(query)
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [query])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="fixed inset-x-4 top-20 mx-auto max-w-2xl">
        <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl">
          <div className="flex items-center p-4 border-b border-gray-700">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search BRANDBOOST AI..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
              autoFocus
            />
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {loading && <div className="p-4 text-center text-gray-400">Searching...</div>}

            {!loading && results.length === 0 && query && (
              <div className="p-4 text-center text-gray-400">No results found for "{query}"</div>
            )}

            {!loading && results.length === 0 && !query && (
              <div className="p-4 text-center text-gray-400">Start typing to search...</div>
            )}

            {results.map((result, index) => (
              <Link
                key={index}
                href={result.url}
                onClick={onClose}
                className="block p-4 hover:bg-gray-800 border-b border-gray-700 last:border-b-0 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-white font-medium mb-1">{result.title}</h3>
                    <p className="text-gray-400 text-sm">{result.description}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-500 mt-1" />
                </div>
              </Link>
            ))}

            {aiSuggestion && (
              <div className="p-4 bg-gray-800/50 border-t border-gray-700">
                <h4 className="text-white font-medium mb-2">AI Suggestion:</h4>
                <p className="text-gray-300 text-sm">{aiSuggestion}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
