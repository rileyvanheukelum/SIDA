import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { Prisma, PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})

const prisma = new PrismaClient({ adapter })

const TEST_PASSWORD = 'SidaTest123!'

async function main() {
  const passwordHash = await hash(TEST_PASSWORD, 12)

  // ==========================================
  // MEMBERS
  // ==========================================

  const members: Omit<Prisma.MemberCreateInput, 'passwordHash'>[] = [
    {
      id: 'member-alex',
      name: 'Alex Morgan',
      email: 'alex.morgan@sida.test',
      role: 'LEADERSHIP',
      title: 'SIDA President & Graphic Designer',
      bio: 'Graphic designer focused on visual identity, typography, and building meaningful creative experiences. I enjoy helping students turn early ideas into polished work.',
      disciplines: ['Graphic Design', 'Branding', 'Typography'],
      profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    },
    {
      id: 'member-jordan',
      name: 'Jordan Lee',
      email: 'jordan.lee@sida.test',
      role: 'MEMBER',
      title: 'Illustrator & Visual Artist',
      bio: 'An illustrator interested in character design, editorial artwork, and combining traditional drawing with digital techniques.',
      disciplines: ['Illustration', 'Digital Art', 'Character Design'],
      profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    },
    {
      id: 'member-sam',
      name: 'Sam Rivera',
      email: 'sam.rivera@sida.test',
      role: 'MEMBER',
      title: 'Photographer',
      bio: 'I work with portraiture, event photography, and visual storytelling. I love finding interesting compositions in everyday environments.',
      disciplines: ['Photography', 'Photo Editing', 'Portraiture'],
      profileImage: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400',
    },
    {
      id: 'member-taylor',
      name: 'Taylor Brooks',
      email: 'taylor.brooks@sida.test',
      role: 'MEMBER',
      title: 'Web & UI Designer',
      bio: 'Interested in designing accessible, intuitive digital experiences. I enjoy bringing together visual design and front-end development.',
      disciplines: ['Web Design', 'UI/UX', 'Front-End Development'],
      profileImage: null,
    },
    {
      id: 'member-casey',
      name: 'Casey Bennett',
      email: 'casey.bennett@sida.test',
      role: 'MEMBER',
      title: 'Motion Designer',
      bio: 'Motion graphics artist exploring animation, title sequences, and visual effects. I enjoy using movement to make ideas more engaging.',
      disciplines: ['Motion Graphics', 'Animation', 'Video Editing'],
      profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    },
    {
      id: 'member-morgan',
      name: 'Morgan Chen',
      email: 'morgan.chen@sida.test',
      role: 'MEMBER',
      title: 'Print & Editorial Designer',
      bio: 'I love creating printed materials, editorial layouts, posters, and thoughtful typographic systems.',
      disciplines: ['Print Design', 'Editorial Design', 'Typography'],
      profileImage: null,
    },
    {
      id: 'member-drew',
      name: 'Drew Wilson',
      email: 'drew.wilson@sida.test',
      role: 'MEMBER',
      title: '3D Artist',
      bio: 'A 3D artist interested in product visualization, environment design, and stylized digital worlds.',
      disciplines: ['3D Modeling', '3D Animation', 'Digital Art'],
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    {
      id: 'member-avery',
      name: 'Avery Patel',
      email: 'avery.patel@sida.test',
      role: 'MEMBER',
      title: 'Creative Writer & Designer',
      bio: 'I combine writing and visual communication to create clear, engaging materials for organizations and community projects.',
      disciplines: ['Writing', 'Content Design', 'Graphic Design'],
      profileImage: null,
    },
  ]

  for (const member of members) {
    await prisma.member.upsert({
      where: { id: member.id },
      update: {
        ...member,
        passwordHash,
      },
      create: {
        ...member,
        passwordHash,
      },
    })
  }

  // ==========================================
  // COMMISSION REQUESTS
  // ==========================================

  const commissions = [
    {
      id: 'commission-01',
      title: 'Campus Coffee Shop Logo',
      description: 'We are looking for a refreshed logo for our student-run coffee shop.',
      requirements: 'Please provide a primary logo, a simplified version, and a small selection of brand colors.',
      contactName: 'Emily Carter',
      contactEmail: 'emily.carter@example.com',
      category: 'Branding',
      timeline: 'Flexible; ideally within four weeks.',
      dueDate: new Date('2027-02-15T12:00:00Z'),
      status: 'SUBMITTED',
    },
    {
      id: 'commission-02',
      title: 'Spring Concert Promotional Posters',
      description: 'Create promotional posters for our upcoming spring concert series.',
      requirements: 'We need a printable poster and a social media version. Event details will be provided.',
      contactName: 'Daniel Foster',
      contactEmail: 'daniel.foster@example.com',
      category: 'Graphic Design',
      timeline: 'Two to three weeks.',
      dueDate: new Date('2027-02-20T12:00:00Z'),
      status: 'REVIEWING',
    },
    {
      id: 'commission-03',
      title: 'Student Organization Website',
      description: 'Our organization needs a simple website to explain our mission and share upcoming events.',
      requirements: 'Mobile-friendly design, about section, events section, and contact information.',
      contactName: 'Olivia James',
      contactEmail: 'olivia.james@example.com',
      category: 'Web Design',
      timeline: 'One to two months.',
      dueDate: new Date('2027-03-15T12:00:00Z'),
      status: 'MATCHED',
    },
    {
      id: 'commission-04',
      title: 'Faculty Portrait Photography',
      description: 'We need updated portraits for a department website and printed materials.',
      requirements: 'Professional headshots for approximately ten faculty members.',
      contactName: 'Michael Reed',
      contactEmail: 'michael.reed@example.com',
      category: 'Photography',
      timeline: 'One afternoon for the photo session.',
      dueDate: new Date('2027-02-28T12:00:00Z'),
      status: 'IN_PROGRESS',
    },
    {
      id: 'commission-05',
      title: 'Annual Art Exhibition Identity',
      description: 'Design a visual identity for our annual student art exhibition.',
      requirements: 'Poster, social media graphics, and a consistent visual identity.',
      contactName: 'Sarah Miller',
      contactEmail: 'sarah.miller@example.com',
      category: 'Branding',
      timeline: 'Six weeks.',
      dueDate: new Date('2027-04-01T12:00:00Z'),
      status: 'COMPLETED',
    },
    {
      id: 'commission-06',
      title: 'Department Newsletter Layout',
      description: 'We need a clean and reusable newsletter template for our department.',
      requirements: 'Create an editable layout that can accommodate articles, images, and announcements.',
      contactName: 'Rebecca Stone',
      contactEmail: 'rebecca.stone@example.com',
      category: 'Editorial Design',
      timeline: 'Three weeks.',
      dueDate: new Date('2027-02-25T12:00:00Z'),
      status: 'DECLINED',
    },
    {
      id: 'commission-07',
      title: 'Theatre Production Photography',
      description: 'Photograph rehearsals and performances for our upcoming theatre production.',
      requirements: 'Edited photographs suitable for social media and archival use.',
      contactName: 'Thomas Green',
      contactEmail: 'thomas.green@example.com',
      category: 'Photography',
      timeline: 'During production week.',
      dueDate: new Date('2027-03-10T12:00:00Z'),
      status: 'SUBMITTED',
    },
    {
      id: 'commission-08',
      title: 'Animated Campus Welcome Video',
      description: 'Create a short animated video introducing new students to campus resources.',
      requirements: 'Approximately 30–45 seconds, with captions and a friendly visual style.',
      contactName: 'Laura White',
      contactEmail: 'laura.white@example.com',
      category: 'Animation',
      timeline: 'Four to six weeks.',
      dueDate: new Date('2027-03-30T12:00:00Z'),
      status: 'REVIEWING',
    },
    {
      id: 'commission-09',
      title: 'Community Garden Signage',
      description: 'Design a small collection of signs for our community garden.',
      requirements: 'Directional signage, garden rules, and plant identification signs.',
      contactName: 'Peter Adams',
      contactEmail: 'peter.adams@example.com',
      category: 'Print Design',
      timeline: 'Three weeks.',
      dueDate: new Date('2027-03-05T12:00:00Z'),
      status: 'MATCHED',
    },
    {
      id: 'commission-10',
      title: 'Product Photography for Student Business',
      description: 'A student-owned business needs product images for an online storefront.',
      requirements: 'A consistent collection of clean product photographs with edited backgrounds.',
      contactName: 'Grace Turner',
      contactEmail: 'grace.turner@example.com',
      category: 'Photography',
      timeline: 'Two weeks.',
      dueDate: new Date('2027-02-22T12:00:00Z'),
      status: 'IN_PROGRESS',
    },
    {
      id: 'commission-11',
      title: 'Alumni Event Invitation',
      description: 'Create a digital invitation for an upcoming alumni networking event.',
      requirements: 'A polished invitation suitable for email and social media.',
      contactName: 'Nathan Brooks',
      contactEmail: 'nathan.brooks@example.com',
      category: 'Graphic Design',
      timeline: 'One week.',
      dueDate: new Date('2027-02-10T12:00:00Z'),
      status: 'COMPLETED',
    },
    {
      id: 'commission-12',
      title: 'Custom Illustrated Book Cover',
      description: 'We are looking for an illustrated cover for a small independent publication.',
      requirements: 'Front cover artwork with space for title and author typography.',
      contactName: 'Isabel Wright',
      contactEmail: 'isabel.wright@example.com',
      category: 'Illustration',
      timeline: 'Four weeks.',
      dueDate: new Date('2027-03-20T12:00:00Z'),
      status: 'DECLINED',
    },
  ] as const

  for (const commission of commissions) {
    await prisma.commissionRequest.upsert({
      where: { id: commission.id },
      update: commission,
      create: commission,
    })
  }

  // ==========================================
  // COMMISSION ASSIGNMENTS
  // ==========================================

  const assignments = [
    { id: 'assignment-01', commissionRequestId: 'commission-03', memberId: 'member-taylor' },
    { id: 'assignment-02', commissionRequestId: 'commission-04', memberId: 'member-sam' },
    { id: 'assignment-03', commissionRequestId: 'commission-05', memberId: 'member-alex' },
    { id: 'assignment-04', commissionRequestId: 'commission-05', memberId: 'member-morgan' },
    { id: 'assignment-05', commissionRequestId: 'commission-08', memberId: 'member-casey' },
    { id: 'assignment-06', commissionRequestId: 'commission-09', memberId: 'member-jordan' },
    { id: 'assignment-07', commissionRequestId: 'commission-09', memberId: 'member-alex' },
    { id: 'assignment-08', commissionRequestId: 'commission-10', memberId: 'member-sam' },
    { id: 'assignment-09', commissionRequestId: 'commission-11', memberId: 'member-avery' },
    { id: 'assignment-10', commissionRequestId: 'commission-12', memberId: 'member-jordan' },
  ]

  for (const assignment of assignments) {
    await prisma.commissionAssignment.upsert({
      where: {
        commissionRequestId_memberId: {
          commissionRequestId: assignment.commissionRequestId,
          memberId: assignment.memberId,
        },
      },
      update: {},
      create: assignment,
    })
  }

  // ==========================================
  // PORTFOLIO WORK
  // ==========================================

  const works = [
    // APPROVED WORK (12)
    {
      id: 'work-01',
      memberId: 'member-alex',
      commissionRequestId: 'commission-05',
      title: 'Annual Exhibition Identity',
      description: 'A cohesive visual identity developed for a student art exhibition, including typography, color, and promotional materials.',
      category: 'Graphic Design',
      mediaUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-02',
      memberId: 'member-jordan',
      commissionRequestId: 'commission-12',
      title: 'Botanical Illustration',
      description: 'A detailed digital illustration exploring natural forms, organic shapes, and layered color.',
      category: 'Illustration',
      mediaUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-03',
      memberId: 'member-sam',
      commissionRequestId: 'commission-04',
      title: 'Campus Portrait Series',
      description: 'A collection of environmental portraits highlighting the people and personalities that make up our campus community.',
      category: 'Photography',
      mediaUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-04',
      memberId: 'member-taylor',
      commissionRequestId: 'commission-03',
      title: 'Organization Website Concept',
      description: 'A responsive website concept with a clear information hierarchy and accessible navigation.',
      category: 'Web Design',
      mediaUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-05',
      memberId: 'member-casey',
      commissionRequestId: 'commission-08',
      title: 'Animated Title Sequence',
      description: 'A short motion graphics sequence exploring kinetic typography and transitions.',
      category: 'Animation',
      mediaUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-06',
      memberId: 'member-morgan',
      commissionRequestId: 'commission-05',
      title: 'Editorial Layout Study',
      description: 'A multi-page editorial design study using a structured grid and expressive typography.',
      category: 'Editorial Design',
      mediaUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-07',
      memberId: 'member-drew',
      title: 'Abstract 3D Environment',
      description: 'A stylized 3D environment created through modeling, lighting, and material experimentation.',
      category: '3D Art',
      mediaUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-08',
      memberId: 'member-avery',
      commissionRequestId: 'commission-11',
      title: 'Alumni Event Invitation',
      description: 'A digital invitation balancing clear event information with a refined visual identity.',
      category: 'Graphic Design',
      mediaUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-09',
      memberId: 'member-alex',
      title: 'Experimental Typography',
      description: 'An exploration of expressive letterforms, contrast, and typographic composition.',
      category: 'Typography',
      mediaUrl: 'https://images.unsplash.com/photo-1509223197845-458d87318791?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-10',
      memberId: 'member-jordan',
      title: 'Character Design Collection',
      description: 'A series of original character concepts exploring silhouette, personality, and color.',
      category: 'Illustration',
      mediaUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-11',
      memberId: 'member-sam',
      title: 'Architectural Details',
      description: 'A photographic study of campus architecture, texture, and geometric composition.',
      category: 'Photography',
      mediaUrl: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },
    {
      id: 'work-12',
      memberId: 'member-taylor',
      title: 'Mobile Dashboard Interface',
      description: 'A mobile-first interface concept focused on usability, readability, and consistent components.',
      category: 'UI/UX',
      mediaUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200',
      thumbnailUrl: null,
      status: 'APPROVED',
    },

    // PENDING WORK (5)
    {
      id: 'work-13',
      memberId: 'member-casey',
      title: 'Campus Life Motion Reel',
      description: 'A short animated reel showcasing campus activities through transitions, kinetic typography, and motion graphics.',
      category: 'Animation',
      mediaUrl: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1200',
      thumbnailUrl: null,
      status: 'PENDING',
    },
    {
      id: 'work-14',
      memberId: 'member-morgan',
      title: 'Community Event Poster',
      description: 'A poster concept designed to promote a campus-wide community event.',
      category: 'Graphic Design',
      mediaUrl: 'https://images.unsplash.com/photo-1509223197845-458d87318791?w=1200',
      thumbnailUrl: null,
      status: 'PENDING',
    },
    {
      id: 'work-15',
      memberId: 'member-drew',
      title: 'Product Visualization',
      description: 'A 3D product visualization exploring reflective materials, studio lighting, and composition.',
      category: '3D Art',
      mediaUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200',
      thumbnailUrl: null,
      status: 'PENDING',
    },
    {
      id: 'work-16',
      memberId: 'member-avery',
      title: 'Student Resource Guide',
      description: 'A proposed guide that combines concise writing and visual organization to help students find campus resources.',
      category: 'Editorial Design',
      mediaUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=1200',
      thumbnailUrl: null,
      status: 'PENDING',
    },
    {
      id: 'work-17',
      memberId: 'member-jordan',
      title: 'Fantasy Environment Illustration',
      description: 'A digital painting exploring atmospheric perspective, color, and imaginative worldbuilding.',
      category: 'Digital Art',
      mediaUrl: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200',
      thumbnailUrl: null,
      status: 'PENDING',
    },

    // DENIED WORK (4)
    {
      id: 'work-18',
      memberId: 'member-sam',
      title: 'Portrait Lighting Experiment',
      description: 'An experimental portrait series exploring dramatic lighting and unconventional framing.',
      category: 'Photography',
      mediaUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200',
      thumbnailUrl: null,
      status: 'DENIED',
      reviewNotes: 'Please submit a more cohesive selection and ensure all images are appropriately edited.',
    },
    {
      id: 'work-19',
      memberId: 'member-taylor',
      title: 'Website Landing Page',
      description: 'An early landing page design concept for a personal project.',
      category: 'Web Design',
      mediaUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200',
      thumbnailUrl: null,
      status: 'DENIED',
      reviewNotes: 'Please provide a more complete presentation and clarify the intended audience.',
    },
    {
      id: 'work-20',
      memberId: 'member-morgan',
      title: 'Experimental Magazine Cover',
      description: 'An initial magazine cover exploration using photography and typography.',
      category: 'Editorial Design',
      mediaUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200',
      thumbnailUrl: null,
      status: 'DENIED',
      reviewNotes: 'The submitted image needs additional refinement before it can be featured.',
    },
    {
      id: 'work-21',
      memberId: 'member-drew',
      title: '3D Object Study',
      description: 'A preliminary 3D modeling exercise exploring form and material.',
      category: '3D Art',
      mediaUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1200',
      thumbnailUrl: null,
      status: 'DENIED',
      reviewNotes: 'Please submit a finished render with improved lighting and presentation.',
    },
  ] as const

  for (const work of works) {
    const reviewed = work.status !== 'PENDING'

    await prisma.work.upsert({
      where: { id: work.id },
      update: {
        ...work,
        reviewedAt: reviewed ? new Date('2026-12-10T15:00:00Z') : null,
      },
      create: {
        ...work,
        reviewedAt: reviewed ? new Date('2026-12-10T15:00:00Z') : null,
      },
    })
  }

  // ==========================================
  // COMMENTS
  // ==========================================

  const comments = [
    {
      id: 'comment-01',
      workId: 'work-01',
      author: 'Alex Morgan',
      body: 'Excited to share the final identity system. The goal was to make the exhibition feel cohesive while giving each artist room to stand out.',
    },
    {
      id: 'comment-02',
      workId: 'work-01',
      author: 'Jordan Lee',
      body: 'The typography and color system work really well together!',
    },
    {
      id: 'comment-03',
      workId: 'work-03',
      author: 'Sam Rivera',
      body: 'A few selections from the latest campus portrait session.',
    },
    {
      id: 'comment-04',
      workId: 'work-04',
      author: 'Taylor Brooks',
      body: 'This concept prioritizes a simple navigation system and a layout that adapts to smaller screens.',
    },
    {
      id: 'comment-05',
      workId: 'work-05',
      author: 'Casey Bennett',
      body: 'Testing a few different animation rhythms and transition styles for this sequence.',
    },
    {
      id: 'comment-06',
      workId: 'work-12',
      author: 'Taylor Brooks',
      body: 'The next iteration will include additional interaction states and accessibility refinements.',
    },
    {
      id: 'comment-07',
      workId: 'work-13',
      author: 'Casey Bennett',
      body: 'This is an early version of the reel. Feedback on pacing and transitions is welcome!',
    },
  ]

  for (const comment of comments) {
    await prisma.comment.upsert({
      where: { id: comment.id },
      update: comment,
      create: comment,
    })
  }

  console.log('SIDA database seeded successfully.')
  console.log(`Members: ${members.length}`)
  console.log(`Commissions: ${commissions.length}`)
  console.log(`Assignments: ${assignments.length}`)
  console.log(`Works: ${works.length}`)
  console.log(`Comments: ${comments.length}`)
}

main()
  .catch((error) => {
    console.error('Error while seeding database:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })