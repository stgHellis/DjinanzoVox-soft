"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Check, Search, Globe2, Users, TrendingUp } from "lucide-react"
import { SUPPORTED_LANGUAGES } from "@/lib/translator"
import { useState, useMemo } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function LanguagesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState<string>("all")
  const [selectedFamily, setSelectedFamily] = useState<string>("all")

  const regions = useMemo(() => {
    const uniqueRegions = new Set(SUPPORTED_LANGUAGES.map((lang) => lang.region))
    return Array.from(uniqueRegions).sort()
  }, [])

  const families = useMemo(() => {
    const uniqueFamilies = new Set(SUPPORTED_LANGUAGES.map((lang) => lang.family))
    return Array.from(uniqueFamilies).sort()
  }, [])

  const filteredLanguages = useMemo(() => {
    return SUPPORTED_LANGUAGES.filter((language) => {
      const matchesSearch =
        language.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        language.nativeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        language.code.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesRegion = selectedRegion === "all" || language.region === selectedRegion
      const matchesFamily = selectedFamily === "all" || language.family === selectedFamily

      return matchesSearch && matchesRegion && matchesFamily
    })
  }, [searchQuery, selectedRegion, selectedFamily])

  const stats = useMemo(() => {
    return {
      total: SUPPORTED_LANGUAGES.length,
      regions: regions.length,
      families: families.length,
    }
  }, [regions.length, families.length])

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 lg:pl-72">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-balance text-4xl font-bold tracking-tight">Supported Languages</h1>
            <p className="mt-2 text-pretty text-muted-foreground">
              DjinanzoVox Soft supports transcription and translation in {stats.total} languages across {stats.regions}{" "}
              regions
            </p>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Globe2 className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Total Languages</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.total}</div>
                <p className="text-xs text-muted-foreground">Active and supported</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Regions</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.regions}</div>
                <p className="text-xs text-muted-foreground">Geographic coverage</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Language Families</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.families}</div>
                <p className="text-xs text-muted-foreground">Linguistic diversity</p>
              </CardContent>
            </Card>
          </div>

          <div className="mb-6 flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search languages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filter by region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedFamily} onValueChange={setSelectedFamily}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filter by family" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Families</SelectItem>
                {families.map((family) => (
                  <SelectItem key={family} value={family}>
                    {family}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mb-4 text-sm text-muted-foreground">
            Showing {filteredLanguages.length} of {stats.total} languages
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredLanguages.map((language) => (
              <Card key={language.code} className="hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{language.name}</CardTitle>
                      <CardDescription className="mt-1 text-base">{language.nativeName}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="gap-1">
                      <Check className="h-3 w-3" />
                      Active
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Code:</span>
                      <span className="font-mono font-medium">{language.code}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Region:</span>
                      <span className="font-medium">{language.region}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Family:</span>
                      <span className="font-medium">{language.family}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredLanguages.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No languages found matching your criteria.</p>
              </CardContent>
            </Card>
          )}

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Need Another Language?</CardTitle>
              <CardDescription>We are constantly working to add support for more languages</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>
                If you need transcription or translation support for a language that is not currently available, please
                contact our support team. We prioritize language additions based on user demand and linguistic
                diversity.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
