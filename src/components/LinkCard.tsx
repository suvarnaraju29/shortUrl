import React from 'react';
    import { Link } from 'react-router-dom';
    import { ExternalLink, Trash2, BarChart3, Copy } from 'lucide-react';
    import { format } from 'date-fns';
    import { toast } from 'react-toastify';

    interface LinkData {
      id: string;
      shortCode: string;
      targetUrl: string;
      clicks: number;
      lastClicked: Date | null;
    }

    interface LinkCardProps {
      link: LinkData;
      onDelete: (id: string) => void;
    }

    const LinkCard: React.FC<LinkCardProps> = ({ link, onDelete }) => {
      const shortUrl = `https://short.ly/${link.shortCode}`;

      const handleCopy = async () => {
        try {
          await navigator.clipboard.writeText(shortUrl);
          toast.success('Short URL copied to clipboard!');
        } catch (err) {
          toast.error('Failed to copy URL');
        }
      };

      const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this link?')) {
          onDelete(link.id);
        }
      };

      return (
        <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded text-gray-800">
                  {link.shortCode}
                </code>
                <button
                  onClick={handleCopy}
                  className="p-1 hover:bg-gray-100 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                  title="Copy short URL"
                >
                  <Copy className="h-4 w-4 text-gray-500" />
                </button>
              </div>
              
              <div className="flex items-center space-x-2 mb-3">
                <ExternalLink className="h-4 w-4 text-gray-400 flex-shrink-0" />
                <a
                  href={link.targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-gray-900 truncate"
                  title={link.targetUrl}
                >
                  {link.targetUrl}
                </a>
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center space-x-1">
                  <BarChart3 className="h-4 w-4" />
                  <span>{link.clicks} clicks</span>
                </span>
                {link.lastClicked && (
                  <span>
                    Last clicked: {format(link.lastClicked, 'MMM d, yyyy HH:mm')}
                  </span>
                )}
                {!link.lastClicked && (
                  <span className="text-gray-400">Never clicked</span>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2 ml-4">
              <Link
                to={`/statspage/code/${link.shortCode}`}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                title="View statistics"
              >
                <BarChart3 className="h-4 w-4" />
              </Link>
              <button
                onClick={handleDelete}
                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                title="Delete link"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      );
    };

    export default LinkCard;