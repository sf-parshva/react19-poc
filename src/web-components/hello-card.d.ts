// src/types/hello-card.d.ts
declare namespace JSX {
  interface IntrinsicElements {
    'hello-card': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      title?: string
      count?: number
    }
  }
}
