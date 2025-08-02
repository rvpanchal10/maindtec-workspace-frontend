export type FileType = {
  id: string
  name: string
  language: 'tsx' | 'ts' | 'js' | 'jsx' | 'json'
  lastModified: string
}

export type ProjectType = {
  id: string
  name: string
  description: string
  files: FileType[]
}