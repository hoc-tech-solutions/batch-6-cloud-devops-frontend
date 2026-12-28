import type { Message } from '../types';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

interface MessageItemProps {
  message: Message;
}

export const MessageItem = ({ message }: MessageItemProps) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.sender === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex gap-4 py-4 px-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`flex gap-3 max-w-2xl ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      >
        {!isUser && (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            G
          </div>
        )}

        <div
          className={`rounded-lg px-4 py-3 ${
            isUser
              ? 'bg-blue-600 text-white rounded-br-none'
              : 'bg-dark-800 text-gray-100 rounded-bl-none'
          }`}
        >
          <div className="text-sm leading-relaxed">
            {isUser ? (
              message.content
            ) : (
              <ReactMarkdown
                components={{
                  a: ({ node, ...props }: any) => (
                    <a {...props} className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer" />
                  ),
                  code: ({ node, inline, ...props }: any) => (
                    inline ? (
                      <code {...props} className="bg-dark-700 px-2 py-1 rounded text-xs font-mono" />
                    ) : (
                      <pre className="bg-dark-700 p-3 rounded my-2 overflow-x-auto">
                        <code {...props} />
                      </pre>
                    )
                  ),
                  pre: ({ node, ...props }: any) => <div {...props} />,
                }}
              >
                {message.content}
              </ReactMarkdown>
            )}
          </div>
        </div>

        {!isUser && (
          <button
            onClick={handleCopy}
            className="text-dark-500 hover:text-dark-300 p-2 rounded hover:bg-dark-800 transition-colors flex-shrink-0 self-start mt-1"
            title="Copy message"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        )}
      </div>
    </div>
  );
};
