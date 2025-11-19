import React, { useState, useEffect } from 'react';
    import { Plus, Search } from 'lucide-react';
    import { toast } from 'react-toastify';
    import Header from '../components/Header';
    import Footer from '../components/Footer';
    import LinkCard from '../components/LinkCard';
    import AddLinkModal from '../components/AddLinkModal';

    interface LinkData {
      id: string;
      shortCode: string;
      targetUrl: string;
      clicks: number;
      lastClicked: Date | null;
    }

    const Dashboard = () => {
      const [links, setLinks] = useState<LinkData[]>([]);
      const [filteredLinks, setFilteredLinks] = useState<LinkData[]>([]);
      const [searchTerm, setSearchTerm] = useState('');
      const [isAddModalOpen, setIsAddModalOpen] = useState(false);

      // Mock data for demonstration
      useEffect(() => {
        const mockLinks: LinkData[] = [
          {
            id: '1',
            shortCode: 'abc123',
            targetUrl: 'https://www.example.com/very-long-url-that-needs-shortening',
            clicks: 142,
            lastClicked: new Date('2025-01-15T10:30:00'),
          },
          {
            id: '2',
            shortCode: 'xyz789',
            targetUrl: 'https://github.com/user/repository',
            clicks: 89,
            lastClicked: new Date('2025-01-14T15:45:00'),
          },
          {
            id: '3',
            shortCode: 'demo',
            targetUrl: 'https://docs.example.com/getting-started',
            clicks: 0,
            lastClicked: null,
          },
        ];
        setLinks(mockLinks);
        setFilteredLinks(mockLinks);
      }, []);

      useEffect(() => {
        const filtered = links.filter(
          (link) =>
            link.shortCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
            link.targetUrl.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredLinks(filtered);
      }, [links, searchTerm]);

      const handleAddLink = (data: { url: string; customCode?: string }) => {
        const newLink: LinkData = {
          id: Date.now().toString(),
          shortCode: data.customCode || Math.random().toString(36).substring(2, 8),
          targetUrl: data.url,
          clicks: 0,
          lastClicked: null,
        };
        
        setLinks((prev) => [newLink, ...prev]);
        toast.success('Link added successfully!');
      };

      const handleDeleteLink = (id: string) => {
        setLinks((prev) => prev.filter((link) => link.id !== id));
        toast.success('Link deleted successfully!');
      };

      return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          
          <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
              <p className="text-gray-600">Manage your shortened links and track their performance.</p>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search links..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
              </div>
              
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                <Plus className="h-4 w-4" />
                <span>Add Link</span>
              </button>
            </div>

            {filteredLinks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  {searchTerm ? 'No links match your search.' : 'No links yet.'}
                </div>
                {!searchTerm && (
                  <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="text-gray-600 hover:text-gray-800 underline"
                  >
                    Add your first link
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLinks.map((link) => (
                  <LinkCard
                    key={link.id}
                    link={link}
                    onDelete={handleDeleteLink}
                  />
                ))}
              </div>
            )}
          </main>

          <Footer />

          <AddLinkModal
            isOpen={isAddModalOpen}
            onClose={() => setIsAddModalOpen(false)}
            onSubmit={handleAddLink}
          />
        </div>
      );
    };

    export default Dashboard;