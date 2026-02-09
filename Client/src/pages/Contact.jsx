import React, { useState } from 'react';
import {
  Box, Container, Grid, Typography, TextField, Button, Paper,
  Stack, Avatar, Snackbar, Alert, Divider,
  FormControl, InputLabel, Select, MenuItem, Checkbox, FormControlLabel
} from '@mui/material';
import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import SendIcon from '@mui/icons-material/Send';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import EngineeringIcon from '@mui/icons-material/Engineering';
import BusinessIcon from '@mui/icons-material/Business';
import config from '../config';

const YELLOW = '#FFD400';
const BLACK = '#000000';
const GREY_BORDER = 'rgba(0,0,0,0.06)';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    company: '', projectType: '', budget: '', timeline: '',
    message: ''
  });
  const API_BASE_URL = config.API_BASE_URL;
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.projectType) newErrors.projectType = 'Please select a project type';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const resp = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await resp.json();
      setLoading(false);

      if (resp.ok && data.success) {
        setShowSuccess(true);
        setFormData({
          firstName: '', lastName: '', email: '', phone: '',
          company: '', projectType: '', budget: '', timeline: '',
          message: ''
        });
      } else {
        console.error('Server error:', data);
        alert(data?.message || 'Failed to send message. Try again later.');
      }
    } catch (err) {
      setLoading(false);
      console.error('Network error:', err);
      alert('Network error — please try again later.');
    }
  };


  const contactInfo = [
    {
      icon: <EmailIcon />,
      title: 'Email Support',
      details: ['krishnaengineering641004@gmail.com'],
      color: BLACK,
      action: 'Send Email',
    },
    {
      icon: <PhoneIcon />,
      title: 'Call Us',
      details: ['+91 9600351903(sales)', '+91 8122695225(Support)', 'Mon-Sat: 9:00 AM - 7:00 PM'],
      color: YELLOW,
      action: 'Call Now',
    },
  ];

  const projectTypes = [
    'Coffee Kiosk',
    'Street Food Cart',
    'Juice & Smoothie Bar',
    'Ice Cream Parlor',
    'Bakery Counter',
    'QSR Pod',
    'Custom Solution',
    'Not Sure - Need Consultation',
  ];

  const budgetRanges = [
    'Under ₹30,000',
    '₹30,000 - ₹1,00,000',
    '₹2,00,000 - ₹4,00,000',
    '₹4,00,000 - ₹6,00,000',
    '₹6,00,000 - ₹10,00,000',
    'Above ₹10,00,000',
    'Need Budget Consultation',
  ];

  const timelines = [
    'ASAP (Rush Order)',
    'Within 1 Month',
    '1-3 Months',
    '3-6 Months',
    'More than 6 Months',
    'Flexible Timeline',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
  };

  return (
    <Box>
      <PageHeader
        title="Get In Touch"
        subtitle="Ready to transform your food business vision into reality? Let's start the conversation."
      />

      {/* QUICK STATS */}
      <Box sx={{ py: { xs: 3, md: 4 }, background: 'linear-gradient(180deg, #fafafa 0%, #fff 100%)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 2, md: 3 }} justifyContent="center">
            {[
              { icon: <SupportAgentIcon />, stat: '< 2 Hours', label: 'Average Response Time', bg: YELLOW, textColor: BLACK },
              { icon: <EngineeringIcon />, stat: '500+', label: 'Projects Delivered', bg: BLACK, textColor: YELLOW },
              { icon: <BusinessIcon />, stat: '15+', label: 'States Served', bg: YELLOW, textColor: BLACK },
              { icon: <AccessTimeIcon />, stat: '24/7', label: 'Support Available', bg: BLACK, textColor: YELLOW },
            ].map((item, index) => (
              <Grid item xs={6} md={3} key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  whileHover={{ scale: 1.03, y: -3 }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      textAlign: 'center',
                      p: 2,
                      border: '1px solid',
                      borderColor: GREY_BORDER,
                      borderRadius: 3,
                      width: '100%',
                      maxWidth: 240
                    }}
                  >
                    <Avatar sx={{ width: 44, height: 44, mx: 'auto', mb: 1, bgcolor: item.bg, color: item.textColor }}>
                      {React.cloneElement(item.icon, { fontSize: 'small', style: { color: 'inherit' } })}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: item.textColor, mb: 0.25 }}>
                      {item.stat}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      {item.label}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* MAIN CONTENT */}
      <Box sx={{ py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
            <Grid container spacing={{ xs: 3, md: 4 }} justifyContent="center">
              {/* LEFT: FORM */}
              <Grid item xs={12} lg={8} sx={{ display: 'flex', justifyContent: 'center' }}>
                <motion.div variants={itemVariants} style={{ width: '100%', maxWidth: 900 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: { xs: 2.5, md: 3.5 },
                      borderRadius: 4,
                      background: 'linear-gradient(145deg, #ffffff 0%, #fafafa 100%)',
                      border: '1px solid',
                      borderColor: GREY_BORDER,
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                      width: '100%',
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -40, right: -40, width: 120, height: 120, borderRadius: '50%',
                        background: `radial-gradient(circle, ${YELLOW}10 0%, transparent 70%)`,
                        filter: 'blur(36px)',
                      }}
                    />

                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5, color: BLACK }}>
                        Let’s Build Something Amazing
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        Fill the form and the team will respond within 2 hours with a personalized consultation and quote.
                      </Typography>
                    </Box>

                    <Box component="form" onSubmit={handleSubmit}>
                      <Stack spacing={2.25}>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                          <TextField
                            fullWidth label="First Name" name="firstName"
                            value={formData.firstName} onChange={handleInputChange}
                            error={!!errors.firstName} helperText={errors.firstName} required
                            sx={{ '& .MuiOutlinedInput-root': { '&:hover fieldset,&.Mui-focused fieldset': { borderColor: BLACK, borderWidth: 2 } } }}
                          />
                          <TextField
                            fullWidth label="Last Name" name="lastName"
                            value={formData.lastName} onChange={handleInputChange}
                            error={!!errors.lastName} helperText={errors.lastName} required
                            sx={{ '& .MuiOutlinedInput-root': { '&:hover fieldset,&.Mui-focused fieldset': { borderColor: BLACK, borderWidth: 2 } } }}
                          />
                        </Stack>

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                          <TextField
                            fullWidth label="Email Address" name="email" type="email"
                            value={formData.email} onChange={handleInputChange}
                            error={!!errors.email} helperText={errors.email} required
                            sx={{ '& .MuiOutlinedInput-root': { '&:hover fieldset,&.Mui-focused fieldset': { borderColor: BLACK, borderWidth: 2 } } }}
                          />
                          <TextField
                            fullWidth label="Phone Number" name="phone"
                            value={formData.phone} onChange={handleInputChange}
                            error={!!errors.phone} helperText={errors.phone} required
                            sx={{ '& .MuiOutlinedInput-root': { '&:hover fieldset,&.Mui-focused fieldset': { borderColor: BLACK, borderWidth: 2 } } }}
                          />
                        </Stack>

                        <TextField
                          fullWidth label="Company/Business Name" name="company"
                          value={formData.company} onChange={handleInputChange}
                          error={!!errors.company} helperText={errors.company} required
                          sx={{ '& .MuiOutlinedInput-root': { '&:hover fieldset,&.Mui-focused fieldset': { borderColor: BLACK, borderWidth: 2 } } }}
                        />

                        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                          <FormControl fullWidth error={!!errors.projectType}>
                            <InputLabel>Project Type</InputLabel>
                            <Select name="projectType" value={formData.projectType} onChange={handleInputChange} label="Project Type">
                              {projectTypes.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                            </Select>
                            {errors.projectType &&
                              <Typography variant="caption" color="error" sx={{ ml: 2, mt: 0.5 }}>
                                {errors.projectType}
                              </Typography>
                            }
                          </FormControl>
                          <FormControl fullWidth>
                            <InputLabel>Budget Range</InputLabel>
                            <Select name="budget" value={formData.budget} onChange={handleInputChange} label="Budget Range">
                              {budgetRanges.map((b) => <MenuItem key={b} value={b}>{b}</MenuItem>)}
                            </Select>
                          </FormControl>
                          <FormControl fullWidth>
                            <InputLabel>Timeline</InputLabel>
                            <Select name="timeline" value={formData.timeline} onChange={handleInputChange} label="Timeline">
                              {timelines.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                            </Select>
                          </FormControl>
                        </Stack>

                        {/* Message: not required, max length 25, shows live counter */}
                        <TextField
                          fullWidth label="Project Details & Requirements" name="message"
                          multiline rows={3}
                          value={formData.message} onChange={handleInputChange}
                          error={!!errors.message}
                          helperText={(errors.message ? errors.message + ' — ' : '') + `${formData.message.length}/25`}
                          inputProps={{ maxLength: 25 }}
                          sx={{ '& .MuiOutlinedInput-root': { '&:hover fieldset,&.Mui-focused fieldset': { borderColor: BLACK, borderWidth: 2 } } }}
                        />

                        <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.985 }}>
                          <Button
                            type="submit" variant="contained" size="large" fullWidth disabled={loading}
                            endIcon={loading ? null : <SendIcon />}
                            sx={{
                              py: 1.75, fontSize: '1.05rem', fontWeight: 800,
                              background: loading ? 'grey.400' : `linear-gradient(135deg, ${BLACK} 0%, ${YELLOW} 100%)`,
                              '&:hover': loading ? {} : {
                                background: `linear-gradient(135deg, ${YELLOW}, ${BLACK})`,
                                transform: 'translateY(-1px)',
                                boxShadow: '0 10px 28px rgba(0,0,0,0.18)',
                              },
                              '&:disabled': { background: 'grey.400', color: 'white' },
                            }}
                          >
                            {loading ? 'Sending Your Message...' : 'Send Message & Get Quote'}
                          </Button>
                        </motion.div>
                      </Stack>
                    </Box>
                  </Paper>
                </motion.div>
              </Grid>
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* CONTACT INFO AND MAP SECTION */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'grey.50' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 800, textAlign: 'center', mb: 6, color: BLACK }}>
            Find Us Here
          </Typography>

          <Grid container spacing={4}>
            {/* Contact Information */}
            <Grid item xs={12} md={5}>
              <Stack spacing={3}>
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'grey.200',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 2
                      }}
                    >
                      <Avatar sx={{ bgcolor: info.color, width: 48, height: 48 }}>
                        {info.icon}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                          {info.title}
                        </Typography>
                        {info.details.map((detail, i) => (
                          <Typography key={i} variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                            {detail}
                          </Typography>
                        ))}
                        <Button
                          variant="text"
                          sx={{
                            mt: 1,
                            color: info.color,
                            fontWeight: 600,
                            '&:hover': { backgroundColor: 'transparent', textDecoration: 'underline' }
                          }}
                        >
                          {info.action}
                        </Button>
                      </Box>
                    </Paper>
                  </motion.div>
                ))}
              </Stack>
            </Grid>

            {/* Map */}
            <Grid item xs={12} md={7}>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                style={{ height: '100%' }}
              >
<Paper
  elevation={0}
  sx={{
    height: { xs: 400, md: 500 },
    borderRadius: 3,
    overflow: 'hidden',
    border: '1px solid',
    borderColor: 'grey.200',
    background: '#ffffff',              // solid white like your old UI
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    p: 0,
  }}
>
  <iframe
    title="Krishna Engineering Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31328.79073549997!2d76.98600759172908!3d11.031210581038641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859c0af845f09%3A0xf7edb6868236f368!2sKRISHNA%20ENGINEERING!5e0!3m2!1sen!2sin!4v1758025973397!5m2!1sen!2sin"
    width="600"
    height="450"
    style={{ border: 0, display: 'block' }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</Paper>

              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Snackbar
        open={showSuccess}
        autoHideDuration={6000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setShowSuccess(false)}
          severity="success"
          variant="filled"
          sx={{
            width: '100%',
            fontWeight: 600,
            fontSize: '1.05rem',
            '& .MuiAlert-icon': { fontSize: '1.6rem' },
          }}
        >
          🎉 Message sent successfully! Our team will contact within 2 hours with a detailed quote and consultation.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;
