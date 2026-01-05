"use client"

import * as React from "react"
import { Search, FileText, Zap } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import searchLectures from "@/lib/utils/search-lectures"
import { Lecture } from "@/lib/models/Lecture"

interface LectureSearchResult extends Lecture {
    score?: number;
    matches?: readonly any[];
    textContent?: string;
    _id: string;
}

interface SearchModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

// Utility function to highlight search matches
const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;

    const regex = new RegExp(`(${query.split(' ').join('|')})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) => {
        const isMatch = regex.test(part);
        return isMatch ? (
            <mark key={index} className="bg-yellow-200 dark:bg-yellow-800 px-1 rounded">
                {part}
            </mark>
        ) : (
            part
        );
    });
};

export function SearchModal({ open, onOpenChange }: SearchModalProps) {
    const [searchQuery, setSearchQuery] = React.useState("")
    const [searchResults, setSearchResults] = React.useState<LectureSearchResult[]>([])
    const [isLoading, setIsLoading] = React.useState(false)

    // Enhanced search function with fuzzy search
    const performSearch = React.useCallback(async (query: string) => {
        if (!query.trim()) {
            setSearchResults([])
            return
        }

        setIsLoading(true)

        try {
            const results = await searchLectures(query)
            setSearchResults(results as LectureSearchResult[])
        } catch (error) {
            console.error("Search error:", error)
            setSearchResults([])
        }

        setIsLoading(false)
    }, [])

    // Debounced search
    React.useEffect(() => {
        const timeoutId = setTimeout(() => {
            performSearch(searchQuery)
        }, 300)

        return () => clearTimeout(timeoutId)
    }, [searchQuery, performSearch])

    const handleResultClick = (result: LectureSearchResult) => {
        // Navigate to the selected result
        // Replace with actual navigation logic
        console.log("Selected result:", result)
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[80vh] p-0">
                <DialogHeader className="p-6 pb-2">
                    <DialogTitle className="flex items-center gap-2">
                        <Search className="h-5 w-5" />
                        Search Lectures
                    </DialogTitle>
                </DialogHeader>

                <div className="px-6 pb-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search lectures, topics, or content..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                            autoFocus
                        />
                    </div>
                </div>

                <ScrollArea className="flex-1 max-h-96">
                    <div className="px-6 pb-6">
                        {isLoading ? (
                            <div className="flex items-center justify-center py-6">
                                <div className="text-muted-foreground">Searching...</div>
                            </div>
                        ) : searchResults.length > 0 ? (
                            <div className="space-y-2">
                                {searchResults.map((result, index) => (
                                    <div
                                        key={result._id || index}
                                        className="flex items-start gap-3 p-3 rounded-lg border cursor-pointer hover:bg-muted/50 transition-colors"
                                        onClick={() => handleResultClick(result)}
                                    >
                                        <div className="flex items-center gap-1">
                                            <FileText className="h-4 w-4 text-muted-foreground" />
                                            {result.score && result.score < 0.3 && (
                                                <Zap className="h-3 w-3 text-yellow-500" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="font-medium text-sm truncate">
                                                    {highlightText(result.topic, searchQuery)}
                                                </h4>
                                                <Badge variant="secondary" className="text-xs">
                                                    {result.status}
                                                </Badge>
                                                {result.score && (
                                                    <Badge variant="outline" className="text-xs">
                                                        {Math.round((1 - result.score) * 100)}% match
                                                    </Badge>
                                                )}
                                            </div>
                                            {result.textContent && (
                                                <p className="text-xs text-muted-foreground line-clamp-2">
                                                    {highlightText(result.textContent.substring(0, 150) + "...", searchQuery)}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : searchQuery ? (
                            <div className="flex items-center justify-center py-6">
                                <div className="text-muted-foreground">No results found</div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center py-6">
                                <div className="text-muted-foreground">Start typing to search...</div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    )
}
