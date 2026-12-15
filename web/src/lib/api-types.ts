// Keep these UI types in sync with api/openapi.yaml.

export type Visibility = 'public' | 'private'

export type ApiTokenScope = 'images:upload' | 'images:read_private' | 'images:delete' | 'aliases:write'

export type SetupStatus = {
  initialized: boolean
}

export type SetupRequest = {
  bootstrapToken: string
  displayName: string
  email: string
  password: string
  defaultVisibility: Visibility
  compressionEnabled: boolean
  jpegQuality: number
  webpQuality: number
  pngCompressionLevel: number
  conversionEnabled: boolean
  conversionWebpQuality: number
  conversionWebpLossless: boolean
}

export type AdminSession = {
  adminId: string
  displayName: string
  email: string
  csrfToken: string
  expiresAt: string
}

export type Image = {
  id: string
  originalName: string
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif'
  extension: '.jpg' | '.png' | '.webp' | '.gif'
  width: number
  height: number
  sourceSize: number
  storedSize: number
  sourceSha256: string
  storedSha256: string
  processingSummary: ProcessingSummary
  visibility: Visibility
  uploadedVia: 'admin' | 'api_token' | 'import'
  standardUrl: string
  thumbnailUrl: string
  createdAt: string
}

export type ImageList = {
  items: Image[]
  nextCursor?: string
}

export type MigrationImage = {
  path: string
  originalName: string
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif'
  extension: '.jpg' | '.jpeg' | '.png' | '.webp' | '.gif'
  storedSize: number
  standardUrl: string
  modifiedAt: string
}

export type MigrationImageList = {
  items: MigrationImage[]
  nextCursor?: string
  skippedFiles: number
  mutationsEnabled: boolean
}

type MigrationImageOperationItem = {
  path: string
  status: 'deleted' | 'cleanup_pending' | 'not_found' | 'error'
  removedDirectories?: number
  directoryCleanupPending?: boolean
  errorCode?: string
}

export type MigrationImageBatchResult = {
  items: MigrationImageOperationItem[]
}

export type ImageDetail = Image & {
  aliases: ImageAlias[]
}

export type DeleteImageResult = {
  imageId: string
  imageFileDeleted: boolean
  thumbnailDeleted: boolean
  cleanupPending: boolean
}

export type WebPConversionResult = {
  image: Image
  originalFileDeleted: boolean
  thumbnailUpdated: boolean
  cleanupPending: boolean
}

type BatchOperationItem = {
  imageId: string
  status: 'deleted' | 'cleanup_pending' | 'updated' | 'not_found' | 'error'
  cleanupPending?: boolean
  errorCode?: string
}

export type BatchOperationResult = {
  items: BatchOperationItem[]
}

export type CreatedApiToken = {
  id: string
  name: string
  token: string
  tokenPrefix: string
  scopes: ApiTokenScope[]
  expiresAt: string | null
  status: 'active'
  createdAt: string
}

export type ApiToken = {
  id: string
  name: string
  tokenPrefix: string
  scopes: ApiTokenScope[]
  expiresAt: string | null
  status: 'active' | 'expired' | 'revoked'
  createdAt: string
}

export type ApiTokenList = {
  items: ApiToken[]
}

export type AppSettings = {
  defaultVisibility: Visibility
  compressionEnabled: boolean
  jpegQuality: number
  webpQuality: number
  pngCompressionLevel: number
  conversionEnabled: boolean
  conversionWebpQuality: number
  conversionWebpLossless: boolean
}

type ProcessingSummary = {
  action: 'preserve' | 'compress' | 'convert'
  sourceFormat: 'jpeg' | 'png' | 'webp' | 'gif'
  storedFormat: 'jpeg' | 'png' | 'webp' | 'gif'
  preserved: boolean
  compressionEnabled: boolean
  conversionEnabled: boolean
  compressionRejected?: boolean
}

export type SystemInfo = {
  processingConcurrency: number
  deliveryConcurrency: number
  maxBatchCount: number
  maxUploadBytes: number
  maxTotalPixels: number
  supportedFormats: ('image/jpeg' | 'image/png' | 'image/webp' | 'image/gif')[]
  vipsVersion: string
}

type IndexStats = {
  images: number
  aliases: number
  sessions: number
  tokens: number
}

export type InspectionResult = {
  checkedAt: string
  databaseImages: number
  imageFiles: number
  thumbnailFiles: number
  temporaryFiles: number
  missingImageCount: number
  missingImageIds: string[]
  orphanImageCount: number
  orphanThumbnailCount: number
}

export type RebuildResult = {
  completedAt: string
  images: number
  aliases: number
  sessions: number
  tokens: number
  missingImageCount: number
  missingImageIds: string[]
}

export type DailyMaintenanceResult = {
  completedAt: string
  inspection: InspectionResult
  removedTemporaryFiles: number
  removedOrphanImages: number
  removedOrphanThumbnails: number
  cleanupFailures: number
  indexConsistent: boolean
}

export type SystemOverview = {
  imageCount: number
  storedBytes: number
  migrationStoredBytes: number
  aliasCount: number
  heapAllocBytes: number
  heapSysBytes: number
  rssBytes: number
  goroutines: number
  indexes: IndexStats
  indexConsistent: boolean
  missingImageCount: number
  missingImageIds: string[]
  lastInspection: InspectionResult | null
  lastRebuild: RebuildResult | null
  lastDaily: DailyMaintenanceResult | null
}

export type ImageAlias = {
  id: string
  path: string
  imageId: string
  source: string
  createdAt: string
}

export type ImageAliasList = {
  items: ImageAlias[]
  nextCursor?: string
}

export type ImportResult = {
  imageId: string
  standardUrl: string
  sha256: string
  alias: ImageAlias
}
