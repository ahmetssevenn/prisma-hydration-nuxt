export interface NavigationLink {
  label: string
  href: string
  children?: NavigationLink[]
}

export interface LinkGroup {
  title: string
  links: NavigationLink[]
}

export interface Announcement {
  text: string
  href: string
}

export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface SelectOption {
  value: string
  label: string
}

export type ToastKind = 'success' | 'error' | 'info'

export interface ToastMessage {
  id: number
  kind: ToastKind
  text: string
}

export interface InfoSection {
  heading: string
  paragraphs: string[]
}

export type ButtonVariant = 'light' | 'dark' | 'black' | 'muted' | 'soft' | 'outline'
export type ButtonSize = 'hero' | 'md' | 'sm' | 'lg' | 'overlay'
