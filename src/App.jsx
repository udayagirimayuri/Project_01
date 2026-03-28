import React, { useState, useEffect } from 'react';
import './App.css';

/** * 1. INTERNAL MOCK API 
 * Handles the async requirements of the project.
 */
const mockApi = {
  fetch: () => new Promise(res => setTimeout(() => res([
    {
      id: 1,
      author: "Moderator",
      content: "Welcome to the Forum! This thread demonstrates nested replies.",
      timestamp: "2 hours ago",
      replies: [
        { id: 2, author: "User_A", content: "This is a nested reply!", timestamp: "1 hour ago", replies: [] }
      ]
    }
  ]), 600)),
  
  create: (content) => new Promise(res => setTimeout(() => res({
    id: Date.now(),
    author: "You",
    content,
    timestamp: "Just now",
    replies: []
  }), 400))
};

/** * 2. POST FORM COMPONENT
 * Handles controlled input and submission.
 */
const PostForm = ({ onSubmit, submitLabel, isReply }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text);
    setText('');
  };

  return (
    <div className={isReply ? "" : "post-form"}>
      <form onSubmit={handleSubmit}>
        <textarea 
          placeholder={isReply ? "Write a reply..." : "Start a new discussion..."} 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          rows={isReply ? "2" : "3"}
          required
        />
        <button type="submit" className="btn-primary">{submitLabel}</button>
      </form>
    </div>
  );
};

/** * 3. THREAD COMPONENT (RECURSIVE)
 * Handles the display, collapsing, and nested replies.
 */
const Thread = ({ post, onReply }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="thread-wrapper">
      <div className="post-card">
        <div className="post-header">
          <strong>{post.author}</strong> • {post.timestamp}
          <button className="btn-link" onClick={() => setIsCollapsed(!isCollapsed)}>
            {isCollapsed ? "[+] Expand" : "[-] Collapse"}
          </button>
        </div>

        {!isCollapsed && (
          <>
            <div className="post-content">{post.content}</div>
            <button className="btn-link" onClick={() => setShowReplyForm(!showReplyForm)}>
              {showReplyForm ? "Cancel" : "Reply"}
            </button>

            {showReplyForm && (
              <PostForm 
                isReply={true} 
                submitLabel="Post Reply" 
                onSubmit={(text) => {
                  onReply(post.id, text);
                  setShowReplyForm(false);
                }} 
              />
            )}

            {/* RECURSION: The component renders itself for each reply */}
            {post.replies && post.replies.map(reply => (
              <Thread key={reply.id} post={reply} onReply={onReply} />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

/** * 4. MAIN APP COMPONENT
 * Handles global state and hierarchical data updates.
 */
export default function App() {
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApi.fetch().then(data => {
      setThreads(data);
      setLoading(false);
    });
  }, []);

  const handleCreateThread = async (content) => {
    const newThread = await mockApi.create(content);
    setThreads([newThread, ...threads]);
  };

  const handleReply = (parentId, content) => {
    const findAndReply = (list) => {
      return list.map(item => {
        if (item.id === parentId) {
          const newReply = { id: Date.now(), author: "You", content, timestamp: "Just now", replies: [] };
          return { ...item, replies: [...(item.replies || []), newReply] };
        }
        if (item.replies && item.replies.length > 0) {
          return { ...item, replies: findAndReply(item.replies) };
        }
        return item;
      });
    };
    setThreads(findAndReply(threads));
  };

  return (
    <div className="forum-container">
      <h1 style={{ textAlign: 'center' }}>Discussion Forum</h1>
      
      <PostForm onSubmit={handleCreateThread} submitLabel="Create Thread" isReply={false} />

      {loading ? (
        <div style={{ textAlign: 'center' }}>Loading discussions...</div>
      ) : (
        <main>
          {threads.map(t => (
            <Thread key={t.id} post={t} onReply={handleReply} />
          ))}
        </main>
      )}
    </div>
  );
}