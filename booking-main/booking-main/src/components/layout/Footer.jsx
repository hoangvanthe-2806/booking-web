import React from 'react';
import { Container, Grid, Typography, Box, IconButton, TextField, InputAdornment, Link } from '@mui/material';
import { Facebook, Twitter, LinkedIn, Instagram } from '@mui/icons-material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#0d1c1f', color: '#b8b8b8', padding: '3rem 0' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          {/* About Us Section */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom color="white">
              Về Chúng Tôi
            </Typography>
            <Typography variant="body2">
              Khách sạn của chúng tôi cam kết mang đến trải nghiệm nghỉ dưỡng tuyệt vời nhất cho quý khách.
            </Typography>
          </Grid>

          {/* Contact Section */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom color="white">
              Liên Hệ
            </Typography>
            <Typography variant="body2">
              20 Tống Nhân Phúc, Phường 9
              <br />
              Quận 5, TP.HCM, Việt Nam
            </Typography>
            <Typography variant="body2" mt={1}>
              nguyenbaohoa02@gmail.com
              <br />
              +61 3 8376 6284
            </Typography>
          </Grid>

          {/* Links Section */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom color="white">
              Liên Kết
            </Typography>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Về Khách Sạn', 'Phòng Nghỉ', 'Nhà Hàng & Bar', 'Spa & Wellness', 'Liên Hệ', 'Chính Sách Bảo Mật', 'Điều Khoản & Điều Kiện', 'Chỉ Đường'].map((link, idx) => (
                <li key={idx}>
                  <Link href="#" color="inherit" underline="hover">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </Grid>

          {/* Newsletter Section */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom color="white">
              Đăng Ký Nhận Tin
            </Typography>
            <Typography variant="body2" mb={1}>
              Đăng ký để nhận thông tin về tin tức, ưu đãi và các chương trình đặc biệt.
            </Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Địa chỉ email của bạn"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton edge="end">
                      <ArrowForwardIcon style={{ color: '#b8b8b8' }} />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ backgroundColor: '#fff', borderRadius: '5px' }}
            />
          </Grid>
        </Grid>

        {/* Footer Bottom */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mt={4} pt={2} borderTop="1px solid #3a4a4e">
          <Typography variant="body2">
            &copy; 2024 bởi HoangThe
          </Typography>
          <Box textAlign="center">
            <Typography variant='h3'>
              Dianmant
            </Typography>
            <br />
            <Typography>
              Hotel - Resort
            </Typography>
          </Box>
          <Box>
            <IconButton href="#" size="large" style={{ color: '#b8b8b8' }}>
              <Facebook />
            </IconButton>
            <IconButton href="#" size="large" style={{ color: '#b8b8b8' }}>
              <Twitter />
            </IconButton>
            <IconButton href="#" size="large" style={{ color: '#b8b8b8' }}>
              <Instagram />
            </IconButton>
            <IconButton href="#" size="large" style={{ color: '#b8b8b8' }}>
              <LinkedIn />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </footer>
  );
};

export default Footer;
