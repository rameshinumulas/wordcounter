'use client';

import { useState, useCallback, useMemo } from 'react';

interface Stats {
  words: number;
  chars: number;
  charsNoSpaces: number;
  sentences: number;
  paragraphs: number;
  readingTime: string;
  speakingTime: string;
  uniqueWords: number;
  avgWordLength: number;
  longestWord: string;
}


function computeStats(text: string): Stats {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      words: 0, chars: 0, charsNoSpaces: 0, sentences: 0,
      paragraphs: 0, readingTime: '0 sec', speakingTime: '0 sec',
      uniqueWords: 0, avgWordLength: 0, longestWord: '',
    };
  }

  const wordMatches = trimmed.match(/\b[\w']+\b/g) || [];
  const words = wordMatches.length;

  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;

  // Sentences: split by . ! ? (followed by space or end)
  const sentenceMatches = trimmed.match(/[^.!?]*[.!?]+/g) || [];
  const sentences = sentenceMatches.length || (trimmed.length > 0 ? 1 : 0);

  // Paragraphs
  const paragraphMatches = trimmed.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  const paragraphs = Math.max(paragraphMatches.length, trimmed.length > 0 ? 1 : 0);

  // Reading time (238 wpm average)
  const readMins = words / 238;
  const speakMins = words / 130;

  const formatTime = (mins: number) => {
    if (mins < 1) return `${Math.round(mins * 60)} sec`;
    const m = Math.floor(mins);
    const s = Math.round((mins - m) * 60);
    return s > 0 ? `${m} min ${s} sec` : `${m} min`;
  };

  const uniqueWords = new Set(wordMatches.map(w => w.toLowerCase())).size;
  const avgWordLength = words > 0
    ? Math.round((wordMatches.reduce((a, w) => a + w.length, 0) / words) * 10) / 10
    : 0;
  const longestWord = wordMatches.reduce((a, w) => w.length > a.length ? w : a, '');

  return {
    words, chars, charsNoSpaces, sentences, paragraphs,
    readingTime: formatTime(readMins),
    speakingTime: formatTime(speakMins),
    uniqueWords, avgWordLength, longestWord,
  };
}

export default function WordCounterTool() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => computeStats(text), [text]);

  const handleClear = useCallback(() => setText(''), []);

  const handleCopy = useCallback(() => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  const handlePaste = useCallback(async () => {
    try {
      const t = await navigator.clipboard.readText();
      setText(t);
    } catch {
      // Browser may block clipboard read
    }
  }, []);

  return (
    <div className="space-y-5 animate-fadein">
      {/* Toolbar */}
      <div className="section-card">
        <div className="flex flex-wrap gap-2 mb-3">
          <button className="btn-ghost text-sm" onClick={handleCopy}>
            {copied ? '✓ Copied!' : '⎘ Copy Text'}
          </button>
          <button className="btn-ghost text-sm" onClick={handlePaste}>
            ⌨ Paste
          </button>
          <button
            className="btn-ghost text-sm text-red-500 border-red-200 hover:bg-red-500 hover:text-white hover:border-red-500"
            onClick={handleClear}
          >
            ✕ Clear
          </button>
          <span className="ml-auto text-sm text-gray-400 self-center">
            {text.length.toLocaleString()} characters typed
          </span>
        </div>
        <textarea
          className="editor-textarea"
          placeholder="Start typing or paste your text here... Word count, character count, and all stats update instantly as you type."
          value={text}
          onChange={e => setText(e.target.value)}
          spellCheck
          aria-label="Text input for word counting"
        />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {[
          { label: 'Words', value: stats.words.toLocaleString(), icon: '📝' },
          { label: 'Characters', value: stats.chars.toLocaleString(), icon: '🔤' },
          { label: 'No Spaces', value: stats.charsNoSpaces.toLocaleString(), icon: '✂️' },
          { label: 'Sentences', value: stats.sentences.toLocaleString(), icon: '💬' },
          { label: 'Paragraphs', value: stats.paragraphs.toLocaleString(), icon: '¶' },
          { label: 'Reading Time', value: stats.readingTime, icon: '📖' },
          { label: 'Speaking Time', value: stats.speakingTime, icon: '🎙' },
          { label: 'Unique Words', value: stats.uniqueWords.toLocaleString(), icon: '🔑' },
        ].map(({ label, value, icon }) => (
          <div key={label} className="stat-card animate-fadein">
            <div className="text-xl mb-1">{icon}</div>
            <div className="stat-number">{value}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>

      {/* Extra Info */}
      {stats.words > 0 && (
        <div className="section-card flex flex-wrap gap-6 text-sm text-gray-600 animate-fadein">
          <span>
            <strong className="text-gray-800">Avg word length:</strong> {stats.avgWordLength} chars
          </span>
          <span>
            <strong className="text-gray-800">Longest word:</strong>{' '}
            <code className="bg-blue-50 text-blue-700 px-1 rounded">{stats.longestWord}</code>
          </span>
          <span>
            <strong className="text-gray-800">Lexical density:</strong>{' '}
            {stats.words > 0
              ? Math.round((stats.uniqueWords / stats.words) * 100)
              : 0}%
          </span>
        </div>
      )}

    </div>
  );
}
