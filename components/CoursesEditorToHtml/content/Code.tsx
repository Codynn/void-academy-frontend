import { useState } from 'react'

export function Code({ id, data }: { id: string; data: any }) {
  const [isCopied, setIsCopied] = useState(false)
  const codeText = typeof data?.code === 'string' ? data.code : ''

  const handleCopy = async () => {
    if (!codeText) return
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(codeText)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = codeText
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.focus()
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 1500)
    } catch {
      setIsCopied(false)
    }
  }

  return (
    <>
      <div className='relative'>
        <button
          type='button'
          onClick={handleCopy}
          aria-label='Copy code'
          className='absolute right-3 top-3 rounded-md border border-black/20 bg-white px-2 py-1 text-xs font-medium text-gray-700 shadow-sm transition-colors hover:border-black/40 hover:text-black dark:border-[#454545] dark:bg-[#1f1f1f] dark:text-[rgba(255,255,255,0.8)] dark:hover:border-[#454545] dark:hover:text-[#f5f5f5]'
        >
          {isCopied ? 'Copied' : 'Copy'}
        </button>
        <pre
          id={id}
          style={{ overflowWrap: 'break-word' }}
          className='border-[#454545] border rounded-xl whitespace-pre-wrap text-black p-4 pr-14 dark:border-[#454545] dark:text-[#f5f5f5]'
        >
          {codeText}
        </pre>
      </div>
      <br />
    </>
  )
}
