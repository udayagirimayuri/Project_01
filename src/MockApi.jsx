import React, { useState } from 'react';
// Important: import PostForm from the same folder
import PostForm from './PostForm.jsx';

const Thread = ({ post, onReply }) => {
  const [showReply, setShowReply] = useState(false);

  return (
    <div style={{ marginLeft: '20px', borderLeft: '1px solid #ccc', padding: '10px' }}>
      <div>
        <strong>{post.author}</strong>: {post.content}
        <button onClick={() => setShowReply(!showReply)} style={{ marginLeft: '10px' }}>
          Reply
        </button>
      </div>

      {showReply && (
        <PostForm 
          submitLabel="Send" 
          onSubmit={(txt) => { onReply(post.id, txt); setShowReply(false); }} 
        />
      )}

      {post.replies && post.replies.map(r => (
        <Thread key={r.id} post={r} onReply={onReply} />
      ))}
    </div>
  );
};

export default Thread;