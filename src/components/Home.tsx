import BlogList from './BlogList'
import type { IBlogpost } from '../interfaces/IBlogPost'
import { useEffect, useState } from 'react'
import { blogService } from '../services/blogs.service'
export const Home = () => {
    const [list, setList] = useState<IBlogpost[]>([]);  
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<unknown>(null);

    // Fetch blogs when component mounts
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                setLoading(true);
                setError(null);
                const blogs: IBlogpost[] = await blogService.getBlogs();
                setList(blogs);
            } catch (error) {
                console.error("Failed to fetch blogs:", error);
                setError(error);
                setList([]);
            } finally {
                setLoading(false);
            }
        }
        fetchBlogs();
      }, []);

      
        return <main className="feed">
      <h1>Explore stories</h1>
      {loading ? <p className="text-center">Loading stories…</p> : error ?
        <div className="text-center" role="alert">Couldn’t load stories. <a className="underline" href="/home">Try again</a> or <a className="underline" href="/login">sign in</a>.</div>
        : <BlogList list={list}/>}
    </main>
}

