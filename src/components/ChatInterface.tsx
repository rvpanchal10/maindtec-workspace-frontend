'use client';

import { useState, useRef, useEffect, useMemo } from 'react';

import {
  Box,
  TextField,
  IconButton,
  Typography,
  Paper,
  Avatar,
  Stack,
  CircularProgress,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { useDispatch, useSelector } from 'react-redux';

import { addMessage, selectChatMessagesByTargetId } from '@/redux/chatSlice';

type Props = {
  targetId: string;
  chatTitle: string;
  chatSubtitle: string;
};

export default function ChatInterface({ targetId, chatTitle, chatSubtitle }: Props) {
  const dispatch = useDispatch();
  const selector = useMemo(() => selectChatMessagesByTargetId(targetId), [targetId]);
  const messages = useSelector(selector);

  const [input, setInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || isAiTyping) return;

    setInput('');
    dispatch(addMessage({ targetId, message: { sender: 'user', text: trimmedInput } }));

    setIsAiTyping(true);
    await new Promise((res) => setTimeout(res, 1200));

    const aiResponse = `This is a simulated response to: "${trimmedInput}". In a real application, this would be a generated answer based on the project's context.`;
    dispatch(addMessage({ targetId, message: { sender: 'ai', text: aiResponse } }));
    setIsAiTyping(false);
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiTyping]);

  return (
    <Paper
      elevation={0}
      sx={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'white',
        borderRadius: 4,
        border: '1px solid #e2e8f0',
      }}
    >
      <Box sx={{ p: 2, borderBottom: '1px solid #e2e8f0' }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>{chatTitle}</Typography>
        <Typography variant="body2" color="text.secondary">{chatSubtitle}</Typography>
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3 }}>
        <Stack spacing={3}>
          {messages.map((msg, idx) => (
            <Stack
              key={idx}
              direction="row"
              spacing={2}
              alignItems="flex-start"
              sx={{ justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}
            >
              {msg.sender === 'ai' && <Avatar sx={{ bgcolor: '#073C83' }}>AI</Avatar>}
              <Paper
                elevation={0}
                sx={{
                  p: 1.5,
                  borderRadius: 3,
                  maxWidth: '70%',
                  bgcolor: msg.sender === 'user' ? '#073C83' : '#F1F5F9',
                  color: msg.sender === 'user' ? 'white' : 'text.primary',
                  borderTopLeftRadius: msg.sender === 'ai' ? 2 : 24,
                  borderTopRightRadius: msg.sender === 'user' ? 2 : 24,
                }}
              >
                <Typography variant="body1">{msg.text}</Typography>
              </Paper>
            </Stack>
          ))}
          {isAiTyping && (
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar sx={{ bgcolor: '#073C83' }}>AI</Avatar>
              <CircularProgress size={20} />
            </Stack>
          )}
          <div ref={scrollRef} />
        </Stack>
      </Box>

      <Box
        component="form"
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        sx={{ p: 2, borderTop: '1px solid #e2e8f0', bgcolor: 'common.white' }}
      >
        <TextField
          fullWidth
          autoFocus
          placeholder="Ask a question about the project..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
          disabled={isAiTyping}
          InputProps={{
            endAdornment: (
              <IconButton type="submit" edge="end" disabled={!input.trim() || isAiTyping}>
                <SendIcon sx={{ color: '#073C83' }} />
              </IconButton>
            ),
            sx: { borderRadius: 3, bgcolor: '#F1F5F9' },
          }}
        />
      </Box>
    </Paper>
  );
}