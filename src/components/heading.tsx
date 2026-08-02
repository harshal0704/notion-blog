import React from 'react'

function collectText(el: any, acc: string[] = []): string[] {
  if (typeof el === 'string') {
    acc.push(el)
  } else if (el && typeof el === 'object' && el.props) {
    React.Children.forEach(el.props.children, (child) => {
      collectText(child, acc)
    })
  }
  return acc
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[\s]+/g, '-')
    .replace(/[^\w-]+/g, '')
}

interface HeadingProps {
  children: React.ReactElement
}

const Heading = ({ children }: HeadingProps) => {
  const text = collectText(children).join('')
  const id = slugify(text)

  const child = React.Children.only(children)

  return React.cloneElement(child, {
    id,
    children: (
      <a
        href={`#${id}`}
        style={{
          color: 'inherit',
          textDecoration: 'none',
          position: 'relative' as const,
        }}
      >
        {child.props.children}
        <span
          style={{
            position: 'absolute' as const,
            left: '-1.5em',
            opacity: 0,
            color: 'var(--accent)',
            fontWeight: 400,
            fontSize: '0.85em',
            transition: 'opacity 150ms ease',
          }}
          className="heading-anchor"
          aria-hidden="true"
        >
          #
        </span>
      </a>
    ),
  })
}

export default Heading
