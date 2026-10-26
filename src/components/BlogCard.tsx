import type { FunctionComponent } from "react";
import { Link } from "react-router-dom";
import type { IBlogpost } from "../interfaces/IBlogPost";
import { useTheme } from "../context/ThemeContext";


 
const BlogCard: FunctionComponent<IBlogpost> = (props:IBlogpost) => {
    const {title, description, publishedAt} = props;
    const {imageUrl} = props;
    const {user} = props;
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const date = new Date(publishedAt);
    const prettyDate = date.toLocaleDateString(undefined, {
        month: "short",
        day: "2-digit",
        year: "numeric",
    });

    return (
        
<article
      className={[
        // Container: borderless, subtle divider, smooth hover bg
        "w-full px-4 py-3",
        "transition-colors duration-200",
        isDark ? "hover:bg-slate-800/40 border-white/10" : "hover:bg-slate-100 border-zinc-200",
        "border-b last:border-b-0",
        "rounded-none", // tweets aren't cardy; remove big rounding
      ].join(" ")}
    >
      {/* Header row: avatar, name/handle, timestamp */}
      <header className="flex items-start gap-3">
        {/* Avatar (fallback to first letter if no avatar) */}
        <div className={`h-10 w-10 shrink-0 rounded-full overflow-hidden grid place-items-center text-sm font-semibold ${isDark ? "bg-white/10" : "bg-zinc-200"}`}>
            <span className="uppercase">{user?.username?.[0] ?? "U"}</span>
        </div>

        <div className="flex-1 min-w-0">
          {/* Name + handle + dot + time */}
          <div className="flex items-center gap-1 text-sm">
            <span className="font-semibold truncate">{user?.username}</span>
            <span className={isDark ? "text-white/40" : "text-zinc-400"}>·</span>
            <time className={isDark ? "text-white/60" : "text-zinc-500"}>{prettyDate}</time>
          </div>

          {/* Title as link‑like accent */}
          <h2 className="mt-1 text-base font-semibold leading-tight">
            <span className="text-twitter hover:underline decoration-twitter">
              {title}
            </span>
          </h2>

          {/* Body/description — tweet text style */}
          <p className={`mt-1 text-[15px] leading-6 ${isDark ? "text-white/90" : "text-zinc-700"}`}>
            {description}
          </p>

          {/* Media (optional) */}
          {imageUrl && (
            <div className={`mt-3 overflow-hidden rounded-2xl border ${isDark ? "border-white/10" : "border-zinc-200"}`}>
              <img
                src={`${import.meta.env.VITE_BACKEND_URL}${imageUrl}`}
                alt={title}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          )}

          {/* Footer: lightweight meta/actions row (optional) */}
          <div className={`mt-3 flex items-center gap-4 text-sm ${isDark ? "text-white/60" : "text-zinc-500"}`}>
            <Link
              to={`/blogs/${props.id}`}
              className="hover:text-twitter transition-colors underline decoration-transparent hover:decoration-twitter underline-offset-4"
              aria-label={`Read more: ${title}`}
            >
              Read more
            </Link>
            <span className={isDark ? "text-white/30" : "text-zinc-300"}>·</span>
            <span className="truncate">By {user?.username}</span>
          </div>
        </div>
      </header>
    </article>

    );
}
 
export default BlogCard;