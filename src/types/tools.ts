export interface AITool {
  name: string;
  url: string;
  description: string;
  category: 'image' | 'video' | 'logo' | 'design' | 'creative-suite';
  logo: string;
}

export const AI_TOOLS: AITool[] = [
  {
    name: 'DALL-E',
    url: 'https://chatgpt.com/?openaicom_referred=true',
    description: 'AI image generation by OpenAI',
    category: 'image',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg'
  },
  {
    name: 'Midjourney',
    url: 'https://www.midjourney.com',
    description: 'AI art generation platform',
    category: 'image',
    logo: 'https://www.midjourney.com/imagine'
  },
  {
    name: 'Leonardo AI',
    url: 'https://app.leonardo.ai/image-generation',
    description: 'Creative AI asset generation',
    category: 'image',
    logo: 'https://yt3.googleusercontent.com/a04AUXisIIWkI-Pj5zORQTiDNS9tALLmPc8pxuRT_aEHrCOUDsPQoLuh4QRbfgICortk7tBhyg=s900-c-k-c0x00ffffff-no-rj'
  },
  {
    name: 'Ideogram',
    url: 'https://ideogram.ai/t/explore',
    description: 'Text-to-image AI platform',
    category: 'image',
    logo: 'https://hdrobots.com/wp-content/uploads/2023/11/ideogram-logo.svg'
  },
  {
    name: 'Krea AI',
    url: 'https://www.krea.ai/app',
    description: 'Real-time AI image generation',
    category: 'image',
    logo: 'https://yt3.googleusercontent.com/m_tvS-bflngDWNe0JmLGTSt59jO8VXJY_QM9mCVmwqd2suhEmeZ5bD2egA3Pvknj4rrYIXQmSA=s900-c-k-c0x00ffffff-no-rj'
  },
  {
    name: 'Mage.space',
    url: 'https://www.mage.space',
    description: 'Free AI art generator',
    category: 'image',
    logo: 'https://pbs.twimg.com/profile_images/1920961176764108800/-Sz9D9lP_400x400.jpg'
  },
  {
    name: 'DreamStudio',
    url: 'https://dreamstudio.ai',
    description: 'Stability AI image generation',
    category: 'image',
    logo: 'https://backend.aionlinecourse.com/uploads/ai_software/image/2023/09/dreamstudio.png'
  },
  {
    name: 'Runway',
    url: 'https://runwayml.com',
    description: 'AI-powered video editing',
    category: 'video',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWEGhF6CbJ9HN2IXEL53pPmtwqtLf9qw26cQ&s'
  },
  {
    name: 'Pika Labs',
    url: 'https://pika.art',
    description: 'Text-to-video AI platform',
    category: 'video',
    logo: 'https://pikalabs.org/wp-content/uploads/2023/09/cropped-PikaLabs-icon.jpg'
  },
  {
    name: 'CapCut Pro',
    url: 'https://www.capcut.com',
    description: 'Professional video editing',
    category: 'video',
    logo: 'https://triathlonsol.com/wp-content/uploads/2025/04/fe973ef75e14e96c5fc5cdf4fcdc0ef4.jpg'
  },
  {
    name: 'Looka',
    url: 'https://looka.com',
    description: 'AI logo maker and brand kit',
    category: 'logo',
    logo: 'https://yt3.googleusercontent.com/ytc/AIdro_lp8wH7TCvhvxqELpAmgyR6Knms0PiwV0hF70cOFAqlDQw=s160-c-k-c0x00ffffff-no-rj'
  },
  {
    name: 'LogoAI',
    url: 'https://www.logoai.com',
    description: 'AI-powered logo design',
    category: 'logo',
    logo: 'https://www.logoai.com/img/logo-icons/logoai.svg'
  },
  {
    name: 'Canva',
    url: 'https://www.canva.com',
    description: 'Graphic design platform',
    category: 'design',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa3YN97O31JYAlzd5nUAThlbDiv7kE2m2hjw&s'
  },
  {
    name: 'Kittl',
    url: 'https://www.kittl.com',
    description: 'Design tools for creators',
    category: 'design',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUIVQMNokpYqHSJRV6j1h-6JLh4AWaM9JJEw&s'
  },
  {
    name: 'Adobe Illustrator',
    url: 'https://www.adobe.com/products/illustrator.html',
    description: 'Vector graphics editor',
    category: 'creative-suite',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg'
  },
  {
    name: 'Adobe Premiere Pro',
    url: 'https://www.adobe.com/products/premiere.html',
    description: 'Professional video editing',
    category: 'creative-suite',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg'
  }
];
