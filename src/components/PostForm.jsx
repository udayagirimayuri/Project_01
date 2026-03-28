import React, { useState } from 'react';

const PostForm = ({ onSubmit, submitLabel }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '10px 0' }}>
      <textarea
        style={{ width: '100%', padding: '10px' }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text..."
        required
      />
      <button type="submit">{submitLabel}</button>
    </form>
  );
};

export default PostForm;