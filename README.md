# Uptown Community Services

A comprehensive, equity-focused community services platform with integrated case management, member portal, and service provider coordination.

## 🌟 Overview

Uptown Community Services is a web-based platform designed to support diverse community needs with an emphasis on equity, inclusion, and accessibility. The platform serves:

- **Community Members** experiencing various challenges (homelessness, mental health, substance use, etc.)
- **Service Providers** offering support and resources
- **Case Managers** coordinating comprehensive care
- **All Stakeholders** committed to inclusive, balanced decision-making

## ✨ Features

### Core Capabilities

- **Multi-Portal Access System**
  - Member portal for accessing case information and resources
  - Service provider dashboard for client management
  - Case manager interface for comprehensive coordination

- **Equity-Focused Content**
  - 10 distinct communication tones addressing various community perspectives
  - Content shaped by diverse user experiences
  - Emphasis on serving marginalized and equity-seeking communities

- **Conflict Resolution Framework**
  - 10 evidence-based approaches to conflict resolution
  - Resources for collaboration, mediation, and restorative practices
  - De-escalation and clarification techniques

- **Case Management System**
  - Client tracking and coordination
  - Appointment scheduling
  - Goal setting and progress monitoring
  - Document management
  - Team collaboration tools

### Accessibility Features

- WCAG-compliant design
- Keyboard navigation support
- Screen reader compatibility
- Skip navigation links
- High contrast mode support
- Responsive design for all devices

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required for basic demo

### Installation

1. Clone the repository:
```bash
git clone https://github.com/acesonder/uptown.git
cd uptown
```

2. Open the website:
```bash
# Simply open index.html in your browser
open index.html  # macOS
start index.html  # Windows
xdg-open index.html  # Linux
```

Or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Then visit http://localhost:8000
```

## 📁 File Structure

```
uptown/
├── index.html              # Main homepage
├── portal.html             # Portal login and dashboards
├── styles.css              # Main website styles
├── portal-styles.css       # Portal-specific styles
├── script.js               # Main website JavaScript
├── portal-script.js        # Portal functionality
└── README.md               # This file
```

## 🎨 Pages & Sections

### Homepage (index.html)

1. **Hero Section** - Welcoming introduction highlighting inclusive community support
2. **About Section** - Mission and values emphasizing equity and inclusion
3. **Services Section** - Six core service areas:
   - Case Management
   - Service Provider Network
   - Housing Support
   - Mental Health Resources
   - Addiction Support
   - LGBTQIA2S+ Services

4. **Conflict Resolution Section** - 10 approaches to conflict resolution:
   - Collaboration
   - Compromise
   - Accommodation
   - Avoidance
   - Competition
   - Mediation
   - Restorative Approaches
   - Systems-Based Solutions
   - De-escalation
   - Clarification

5. **Resources Section** - Crisis support, information hub, and service scheduling
6. **Contact Section** - Contact form and office information

### Portal (portal.html)

#### Three Login Options:

1. **Member Portal**
   - View case information
   - Track appointments
   - Monitor goals and progress
   - Access documents
   - Message case managers
   - Access resources

2. **Service Provider Dashboard**
   - Client management
   - Appointment scheduling
   - Case notes
   - Coordination tools

3. **Case Manager Dashboard**
   - Comprehensive case oversight
   - Multi-client coordination
   - Provider network management
   - Urgent case tracking

## 🎯 Target Audiences

The platform is designed to serve:

- Individuals experiencing homelessness
- People facing substance use challenges
- Community members with mental health needs
- Racialized residents
- LGBTQIA2S+ community members
- Children and youth
- Older adults
- People with disabilities
- Families
- Service providers
- Case managers
- Community planners

## 🔐 Demo Credentials

For demonstration purposes, any email and password combination will work in the portal. In a production environment, this would be replaced with secure authentication.

**Example Login:**
- Email: `demo@example.com`
- Password: `password123`

## 💡 Key Design Principles

1. **Equity First** - Centering marginalized voices in all design decisions
2. **Accessibility** - WCAG 2.1 AA compliance
3. **Responsive** - Mobile-first, works on all devices
4. **User-Centered** - Designed based on real community needs
5. **Privacy-Conscious** - Secure, confidential data handling
6. **Inclusive Language** - Person-first, trauma-informed communication

## 🎨 Customization

### Colors (CSS Variables)

Edit `styles.css` to customize the color scheme:

```css
:root {
    --primary-color: #2c5f8d;      /* Main brand color */
    --secondary-color: #4a90c8;    /* Secondary brand color */
    --accent-color: #f39c12;       /* Accent color */
    --success-color: #27ae60;      /* Success states */
}
```

### Content

- **Homepage Content**: Edit `index.html`
- **Portal Content**: Edit `portal.html`
- **Contact Information**: Update in both HTML files

## 🔧 Technical Details

### Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid and Flexbox
- **JavaScript (ES6+)** - Interactive functionality
- **Font Awesome 6.4** - Icons
- **No frameworks** - Vanilla JavaScript for maximum compatibility

### Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🚀 Future Enhancements

Potential additions for production deployment:

- [ ] Backend API integration
- [ ] Database for persistent storage
- [ ] Real authentication system
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Video conferencing integration
- [ ] Document upload/download
- [ ] Advanced reporting
- [ ] Multi-language support
- [ ] Real-time chat
- [ ] Calendar integration
- [ ] Payment processing
- [ ] Mobile app versions

## 🤝 Contributing

This is a community-focused project. Contributions that enhance equity, accessibility, and user experience are welcome.

## 📄 License

Copyright © 2025 Uptown Community Services

## 📞 Support

For questions or support:
- **Email**: support@uptowncommunity.org
- **Phone**: 1-800-XXX-XXXX
- **Address**: 123 Community Street, Cobourg, ON

## 🙏 Acknowledgments

This platform was built with input from diverse community voices, including those often underrepresented in technology design. Special thanks to all community members who shared their experiences to make this platform more inclusive and effective.

---

**Built with equity and inclusion at heart** ❤️