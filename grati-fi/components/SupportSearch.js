import { useState } from 'react';
import { useRouter } from 'next/navigation';

const SupportSearch = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim().length > 0) {
      router.push(`/${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="Search creator by username"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="p-2 rounded-lg bg-slate-800 text-white w-full"
      />
    
      <button type="submit" className="relative inline-flex items-center justify-center px-2.5 py-0.5  me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
<span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
Go
</span>
</button>
    </form>
  );
};

export default SupportSearch;