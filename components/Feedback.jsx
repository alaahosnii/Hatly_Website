'use client';

import React, { useState } from 'react';
import { Box, TextField, Button, Container, Paper, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import PageIntro from './site/PageIntro';

const brandButton = {
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: '999px',
  boxShadow: 'none',
  backgroundColor: '#4141DA',
  '&:hover': { backgroundColor: '#2E2EB0', boxShadow: 'none' },
};

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

const Feedback = () => {
  const [formData, setFormData] = useState({
    description: '',
    images: []
  });
  const [previews, setPreviews] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const imagePromises = files.map(file => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64String = reader.result.split(',')[1];
            resolve({
              data: base64String,
              preview: URL.createObjectURL(file)
            });
          };
          reader.readAsDataURL(file);
        });
      });

      Promise.all(imagePromises).then(images => {
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, ...images.map(img => img.data)]
        }));
        setPreviews(prev => [...prev, ...images.map(img => img.preview)]);
      });
    }
  };

  const handleRemovePhoto = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://hatly-api.onrender.com/api/v2/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('Feedback sent successfully!');
        setFormData({
          description: '',
          images: []
        });
        setPreviews([]);
      } else {
        alert('Failed to send feedback. Please try again.');
      }
    } catch (error) {
      console.error('Error sending feedback:', error);
      alert('An error occurred while sending feedback.');
    }
  };

  return (
    <>
    <PageIntro title="Send us your feedback">
      Something not working, or an idea that would make Hatly better? Tell us. Screenshots help.
    </PageIntro>
    <Box sx={{ bgcolor: '#F4F5FB', py: { xs: 6, md: 10 } }}>
    <Container maxWidth="md">
      <Paper elevation={0} sx={{ p: { xs: 3, sm: 5 }, borderRadius: '24px', boxShadow: 'inset 0 0 0 1px #DFE1F0' }}>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Your feedback"
            name="description"
            multiline
            rows={4}
            value={formData.description}
            onChange={handleChange}
            required
            margin="normal"
          />
          
          <Button
            component="label"
            variant="contained"
            startIcon={<CloudUploadIcon />}
            sx={{ ...brandButton, mt: 2, mb: 2, backgroundColor: '#ECECFC', color: '#4141DA', '&:hover': { backgroundColor: '#DCDCFA', boxShadow: 'none' } }}
          >
            Add screenshots
            <VisuallyHiddenInput 
              type="file" 
              onChange={handlePhotoChange} 
              accept="image/*" 
              multiple 
            />
          </Button>

          {previews.length > 0 && (
            <Box sx={{ mt: 2, mb: 2, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              {previews.map((preview, index) => (
                <Box key={index} sx={{ position: 'relative' }}>
                  <img 
                    src={preview} 
                    alt={`Preview ${index + 1}`} 
                    style={{ 
                      maxWidth: '200px', 
                      maxHeight: '200px',
                      objectFit: 'cover',
                      borderRadius: '4px'
                    }} 
                  />
                  <IconButton
                    size="small"
                    aria-label={`Remove screenshot ${index + 1}`}
                    onClick={() => handleRemovePhoto(index)}
                    sx={{
                      position: 'absolute',
                      top: -8,
                      right: -8,
                      backgroundColor: 'rgba(255, 255, 255, 0.8)',
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      }
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              ))}
            </Box>
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            sx={{ ...brandButton, mt: 3, py: 1.5 }}
          >
            Send feedback
          </Button>
        </Box>
      </Paper>
    </Container>
    </Box>
    </>
  );
};

export default Feedback; 