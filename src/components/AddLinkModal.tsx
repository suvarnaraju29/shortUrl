import React from 'react';
    import { useForm } from 'react-hook-form';
    import { zodResolver } from '@hookform/resolvers/zod';
    import { z } from 'zod';
    import { X } from 'lucide-react';

    const linkSchema = z.object({
      url: z.string().url('Please enter a valid URL'),
      customCode: z.string().optional(),
    });

    type LinkFormData = z.infer<typeof linkSchema>;

    interface AddLinkModalProps {
      isOpen: boolean;
      onClose: () => void;
      onSubmit: (data: LinkFormData) => void;
    }

    const AddLinkModal: React.FC<AddLinkModalProps> = ({ isOpen, onClose, onSubmit }) => {
      const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
      } = useForm<LinkFormData>({
        resolver: zodResolver(linkSchema),
      });

      const handleFormSubmit = (data: LinkFormData) => {
        onSubmit(data);
        reset();
        onClose();
      };

      const handleClose = () => {
        reset();
        onClose();
      };

      if (!isOpen) return null;

      return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Add New Link</h3>
              <button
                onClick={handleClose}
                className="p-2 hover:bg-gray-100 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4">
              <div>
                <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
                  Target URL *
                </label>
                <input
                  {...register('url')}
                  type="url"
                  id="url"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="https://example.com"
                />
                {errors.url && (
                  <p className="mt-1 text-sm text-red-600">{errors.url.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="customCode" className="block text-sm font-medium text-gray-700 mb-2">
                  Custom Short Code (optional)
                </label>
                <input
                  {...register('customCode')}
                  type="text"
                  id="customCode"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="my-custom-code"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Leave empty to generate automatically
                </p>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Add Link
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    };

    export default AddLinkModal;