const mongoose = require('mongoose');
const Post = require('../models/Post.model');
const Admin = require('../models/Admin.model');
require('dotenv').config();

const samplePosts = [
  {
    title: 'JanaSena Party Launches New Youth Empowerment Program',
    content: 'JanaSena Party has announced a comprehensive youth empowerment program aimed at providing skill development and employment opportunities to young people across Andhra Pradesh. The program will focus on technology training, entrepreneurship development, and job placement assistance. Party chief Pawan Kalyan emphasized the importance of empowering youth to build a stronger future for the state.',
    mediaUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80',
    isPublished: true,
    tags: ['youth', 'empowerment', 'education', 'employment']
  },
  {
    title: 'Pawan Kalyan Addresses Farmers Rally in Vijayawada',
    content: 'In a massive gathering at Vijayawada, JanaSena chief Pawan Kalyan addressed thousands of farmers, discussing critical issues affecting agriculture in the region. He outlined the party\'s vision for agricultural reforms, including better MSP, crop insurance, and irrigation facilities. The rally saw participation from farmers across multiple districts who shared their concerns and expectations.',
    mediaUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&q=80',
    isPublished: true,
    tags: ['farmers', 'agriculture', 'rally', 'vijayawada']
  },
  {
    title: 'JanaSena Announces Free Healthcare Initiative for Rural Areas',
    content: 'JanaSena Party has launched a groundbreaking healthcare initiative to provide free medical services to rural communities. The program includes mobile health clinics, free diagnostic services, and medicine distribution. Party leaders stated that accessible healthcare is a fundamental right, and this initiative aims to bridge the gap between urban and rural healthcare facilities.',
    mediaUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80',
    isPublished: true,
    tags: ['healthcare', 'rural', 'initiative', 'welfare']
  },
  {
    title: 'Party Workers Organize Blood Donation Camp in Kakinada',
    content: 'JanaSena party workers organized a successful blood donation camp in Kakinada, collecting over 500 units of blood. The event was part of the party\'s ongoing social service activities. Local leaders praised the volunteers for their dedication and encouraged more such initiatives. The collected blood was donated to government hospitals to help patients in need.',
    mediaUrl: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=400&q=80',
    isPublished: true,
    tags: ['social-service', 'blood-donation', 'kakinada', 'healthcare']
  },
  {
    title: 'JanaSena Demands Better Infrastructure for Government Schools',
    content: 'JanaSena Party has submitted a detailed memorandum to the state government demanding immediate improvements in infrastructure for government schools. The party highlighted issues such as lack of basic facilities, inadequate classrooms, and shortage of teachers. Party representatives visited several schools across the state to assess the ground reality and prepare a comprehensive report.',
    mediaUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80',
    isPublished: true,
    tags: ['education', 'schools', 'infrastructure', 'government']
  },
  {
    title: 'Environmental Protection Drive Launched in Coastal Districts',
    content: 'JanaSena has initiated a major environmental protection campaign in coastal districts, focusing on beach cleaning, mangrove plantation, and awareness programs about marine conservation. Thousands of volunteers participated in the drive, removing tons of plastic waste from beaches. The party emphasized the importance of protecting coastal ecosystems for future generations.',
    mediaUrl: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=400&q=80',
    isPublished: true,
    tags: ['environment', 'coastal', 'conservation', 'cleanup']
  },
  {
    title: 'JanaSena Supports Local Artisans and Handicraft Workers',
    content: 'In an effort to preserve traditional arts and support local artisans, JanaSena Party has launched a platform to promote and sell handicrafts made by local workers. The initiative aims to provide better market access and fair prices to artisans. Party leaders visited various craft clusters to understand their challenges and provide necessary support for skill upgradation and marketing.',
    mediaUrl: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400&q=80',
    isPublished: true,
    tags: ['artisans', 'handicrafts', 'traditional-arts', 'support']
  },
  {
    title: 'Women Empowerment Conference Held in Visakhapatnam',
    content: 'JanaSena organized a large-scale women empowerment conference in Visakhapatnam, bringing together women leaders, entrepreneurs, and activists. The conference focused on economic independence, safety, and political participation of women. Several skill development programs and entrepreneurship opportunities were announced during the event. The party reaffirmed its commitment to women\'s rights and empowerment.',
    mediaUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    isPublished: true,
    tags: ['women', 'empowerment', 'conference', 'visakhapatnam']
  },
  {
    title: 'Party Launches Digital Literacy Program for Senior Citizens',
    content: 'Understanding the importance of digital inclusion, JanaSena has launched a special digital literacy program for senior citizens. The program teaches basic smartphone usage, online banking, and accessing government services digitally. Free training sessions are being conducted across various centers, with volunteers helping elderly citizens become digitally empowered and independent.',
    mediaUrl: 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=400&q=80',
    isPublished: true,
    tags: ['digital-literacy', 'senior-citizens', 'technology', 'education']
  },
  {
    title: 'JanaSena Protests Against Rising Fuel Prices',
    content: 'JanaSena Party organized peaceful protests across multiple cities against the continuous rise in fuel prices. Party workers and supporters gathered in large numbers, demanding immediate relief for common people. Leaders presented a memorandum to district collectors, highlighting how rising fuel costs are affecting daily life and the economy. The party called for reduction in taxes to provide relief to citizens.',
    mediaUrl: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?w=800&q=80',
    mediaType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?w=400&q=80',
    isPublished: true,
    tags: ['protest', 'fuel-prices', 'economy', 'public-issues']
  }
];

const seedPosts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB connected');

    // Find the admin user to associate posts with
    const admin = await Admin.findOne();
    
    if (!admin) {
      console.error('❌ No admin found! Please run seedAdmin.js first.');
      process.exit(1);
    }

    console.log(`Found admin: ${admin.email}`);

    // Clear existing posts (optional - comment out if you want to keep existing posts)
    const existingCount = await Post.countDocuments();
    if (existingCount > 0) {
      console.log(`Found ${existingCount} existing posts. Clearing...`);
      await Post.deleteMany({});
      console.log('✅ Existing posts cleared');
    }

    // Add createdBy field to all sample posts
    const postsWithAdmin = samplePosts.map(post => ({
      ...post,
      createdBy: admin._id
    }));

    // Insert sample posts
    const insertedPosts = await Post.insertMany(postsWithAdmin);
    
    console.log(`\n✅ Successfully added ${insertedPosts.length} sample posts!`);
    console.log('\nSample posts:');
    insertedPosts.forEach((post, index) => {
      console.log(`${index + 1}. ${post.title}`);
    });

    console.log('\n🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding posts:', error);
    process.exit(1);
  }
};

seedPosts();
