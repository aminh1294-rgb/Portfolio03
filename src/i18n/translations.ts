export type Locale = 'en' | 'vi'

export const translations = {
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      education: 'Education',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hello, I'm",
      subtitle:
        'She bridges business goals and technology through clear requirements, User Stories, and collaborative delivery.',
      ctaContact: 'Contact Me',
      ctaCv: 'Download CV',
      available: 'Open to opportunities',
      scroll: 'Scroll to explore',
    },
    about: {
      label: 'About',
      title: 'Turning business needs into actionable solutions',
      objectiveTitle: 'Objective',
      objective: [
        'Experienced in requirement gathering and documentation, including business and functional requirement documents.',
        'Strengths include being proactive, detail-oriented, dependable, and a quick learner.',
        'Seeking a mid-level Business Analyst position.',
      ],
      summaryTitle: 'Professional Summary',
      summary: [
        'Experience in writing User Stories, Software Functional Specifications, design mockups, and wireframes.',
        'Good at UI/UX and logical thinking.',
        'Strong problem-solving and root-cause analytical skills.',
        'Ability to work under pressure and meet tight deadlines.',
        'Knowledge of task management using Jira.',
        'Experience in writing user stories and creating UML diagrams.',
        'Skilled in utilizing Swagger for data validation and comparison.',
      ],
    },
    skills: {
      label: 'Skills',
      title: 'Core competencies',
      modeling: 'Modeling',
      mockup: 'Mockup Tools',
      management: 'Management Tools',
      processModeling: 'Process Modeling Tools',
    },
    experience: {
      label: 'Experience',
      title: 'Where she has delivered value',
      present: 'Present',
      teamSize: 'Team size',
      roles: {
        ba: 'Business Analyst',
        po: 'Product Owner',
      },
      projects: {
        dungQuatEz:
          'Infrastructure and Information Management System for Dung Quat EZ on 2D and 3D Maps',
        map4d: 'Map4D',
        dongHoi:
          'Infrastructure Management System — Construction Project of Dong Hoi City',
      },
      bullets: {
        dungQuatEz1:
          'Gather requirements by facilitating meetings or workshops with clients.',
        dungQuatEz2:
          'Collaborate with stakeholders to ensure alignment between business objectives and technology solutions, and communicate with clients to manage and analyze requirements.',
        dungQuatEz3:
          'Analyze existing systems to propose solutions and present these recommendations to clients.',
        dungQuatEz4:
          'Create mockups or wireframes while working closely with the UI/UX team to finalize the application design.',
        dungQuatEz5: 'Define and maintain User Stories.',
        dungQuatEz6:
          'Address inquiries and provide guidance to development and support teams regarding user stories.',
        dungQuatEz7:
          'Conduct quality assurance, system investigations, and user acceptance testing to identify issues and enhance usability.',
        map4d1:
          'Gather and analyze user needs to ensure the product aligns with market demands.',
        map4d2:
          'Evaluate features of existing products to identify strengths and areas for improvement.',
        map4d3:
          'Decide on features to be developed in various phases, maintaining product vision.',
        map4d4:
          'Schedule releases, ensuring features meet quality standards and timelines.',
        map4d5:
          'Develop and maintain the product backlog, including user stories and functional requirements.',
        map4d6:
          'Participate in sprint meetings to clarify requirements and support the development team.',
        map4d7:
          'Track development progress and make necessary adjustments to keep the project on track.',
        map4d8:
          'Engage in functional testing to ensure features meet user requirements.',
        map4d9:
          'Write release notes for deployed features and outline unresolved items from the current sprint.',
        dongHoi1:
          'Gather and document customer requests, ensuring that all necessary information is included.',
        dongHoi2:
          'Engage with customers to clarify their needs and analyze how the requested changes will affect existing functions within the Scrum framework.',
        dongHoi3:
          'Distribute the requirements as user stories to the design, development, and testing teams, clearly outlining the tasks and deadlines in JIRA.',
        dongHoi4:
          'After changes are implemented, perform thorough testing on the affected functions to ensure they meet the specified requirements and are aligned with the acceptance criteria defined in the user stories.',
        dongHoi5:
          'Write release notes to inform customers about the updates, detailing what has been completed in the latest sprint.',
      },
    },
    education: {
      label: 'Education',
      title: 'Academic background',
      major: 'Major',
    },
    contact: {
      label: 'Contact',
      title: "Let's build something meaningful together",
      description:
        'She is open to discussing Business Analyst opportunities, product collaboration, or requirement consulting.',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      cta: 'Send Email',
    },
    footer: {
      rights: 'All rights reserved.',
      built: 'Business Analyst Portfolio',
    },
    a11y: {
      toggleTheme: 'Toggle theme',
      toggleLanguage: 'Switch language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
  },
  vi: {
    nav: {
      about: 'Giới thiệu',
      skills: 'Kỹ năng',
      experience: 'Kinh nghiệm',
      education: 'Học vấn',
      contact: 'Liên hệ',
    },
    hero: {
      greeting: 'Xin chào, mình là',
      subtitle:
        'Kết nối mục tiêu kinh doanh và công nghệ thông qua tài liệu yêu cầu rõ ràng, User Stories và phối hợp triển khai hiệu quả.',
      ctaContact: 'Liên hệ',
      ctaCv: 'Tải CV',
      available: 'Sẵn sàng cho cơ hội mới',
      scroll: 'Cuộn để khám phá',
    },
    about: {
      label: 'Giới thiệu',
      title: 'Chuyển hóa nhu cầu kinh doanh thành giải pháp khả thi',
      objectiveTitle: 'Mục tiêu',
      objective: [
        'Có kinh nghiệm thu thập và tài liệu hóa yêu cầu, bao gồm tài liệu yêu cầu nghiệp vụ (BRD) và tài liệu yêu cầu chức năng (FRD).',
        'Điểm mạnh: chủ động, tỉ mỉ, đáng tin cậy và học hỏi nhanh.',
        'Đang tìm kiếm vị trí Business Analyst cấp trung.',
      ],
      summaryTitle: 'Tóm tắt chuyên môn',
      summary: [
        'Kinh nghiệm viết User Stories, Software Functional Specifications, mockup thiết kế và wireframe.',
        'Thế mạnh về UI/UX và tư duy logic.',
        'Kỹ năng giải quyết vấn đề và phân tích nguyên nhân gốc rễ tốt.',
        'Làm việc hiệu quả dưới áp lực và đáp ứng deadline gấp.',
        'Am hiểu quản lý công việc bằng Jira.',
        'Kinh nghiệm viết User Stories và tạo sơ đồ UML.',
        'Thành thạo Swagger để kiểm tra và đối chiếu dữ liệu.',
      ],
    },
    skills: {
      label: 'Kỹ năng',
      title: 'Năng lực cốt lõi',
      modeling: 'Mô hình hóa',
      mockup: 'Công cụ Mockup',
      management: 'Công cụ Quản lý',
      processModeling: 'Công cụ Mô hình hóa Quy trình',
    },
    experience: {
      label: 'Kinh nghiệm',
      title: 'Dự án đã tham gia',
      present: 'Hiện tại',
      teamSize: 'Quy mô team',
      roles: {
        ba: 'Business Analyst',
        po: 'Product Owner',
      },
      projects: {
        dungQuatEz:
          'Hệ thống Quản lý Hạ tầng và Thông tin Khu kinh tế Dung Quất trên Bản đồ 2D và 3D',
        map4d: 'Map4D',
        dongHoi:
          'Hệ thống Quản lý Hạ tầng — Dự án Xây dựng Thành phố Đồng Hới',
      },
      bullets: {
        dungQuatEz1:
          'Thu thập yêu cầu thông qua điều phối họp hoặc workshop với khách hàng.',
        dungQuatEz2:
          'Phối hợp stakeholder đảm bảo đồng bộ mục tiêu kinh doanh và giải pháp công nghệ; trao đổi với khách hàng để quản lý và phân tích yêu cầu.',
        dungQuatEz3:
          'Phân tích hệ thống hiện tại để đề xuất giải pháp và trình bày khuyến nghị với khách hàng.',
        dungQuatEz4:
          'Tạo mockup hoặc wireframe, phối hợp chặt chẽ với team UI/UX để hoàn thiện thiết kế ứng dụng.',
        dungQuatEz5: 'Định nghĩa và duy trì User Stories.',
        dungQuatEz6:
          'Giải đáp thắc mắc và hướng dẫn team phát triển và hỗ trợ về User Stories.',
        dungQuatEz7:
          'Thực hiện QA, điều tra hệ thống và User Acceptance Testing (UAT) để phát hiện vấn đề và cải thiện trải nghiệm.',
        map4d1:
          'Thu thập và phân tích nhu cầu người dùng để sản phẩm phù hợp thị trường.',
        map4d2:
          'Đánh giá tính năng sản phẩm hiện có để xác định điểm mạnh và hướng cải tiến.',
        map4d3:
          'Quyết định tính năng phát triển theo từng giai đoạn, duy trì tầm nhìn sản phẩm.',
        map4d4:
          'Lên lịch release, đảm bảo tính năng đạt chất lượng và tiến độ.',
        map4d5:
          'Xây dựng và duy trì Product Backlog, bao gồm User Stories và yêu cầu chức năng.',
        map4d6:
          'Tham gia sprint meeting để làm rõ yêu cầu và hỗ trợ team phát triển.',
        map4d7:
          'Theo dõi tiến độ phát triển và điều chỉnh khi cần để giữ dự án đúng hướng.',
        map4d8:
          'Thực hiện functional testing đảm bảo tính năng đáp ứng yêu cầu người dùng.',
        map4d9:
          'Viết release notes cho tính năng đã triển khai và liệt kê hạng mục chưa hoàn thành trong sprint.',
        dongHoi1:
          'Thu thập và tài liệu hóa yêu cầu khách hàng, đảm bảo đầy đủ thông tin cần thiết.',
        dongHoi2:
          'Trao đổi với khách hàng để làm rõ nhu cầu và phân tích tác động của thay đổi lên chức năng hiện có trong khung Scrum.',
        dongHoi3:
          'Phân phối yêu cầu dưới dạng User Stories cho team thiết kế, phát triển và kiểm thử; mô tả rõ task và deadline trên JIRA.',
        dongHoi4:
          'Sau khi triển khai thay đổi, kiểm thử kỹ các chức năng liên quan để đảm bảo đáp ứng yêu cầu và tiêu chí chấp nhận trong User Stories.',
        dongHoi5:
          'Viết release notes thông báo cập nhật cho khách hàng, mô tả hạng mục hoàn thành trong sprint gần nhất.',
      },
    },
    education: {
      label: 'Học vấn',
      title: 'Nền tảng học thuật',
      major: 'Chuyên ngành',
    },
    contact: {
      label: 'Liên hệ',
      title: 'Cùng xây dựng giải pháp có ý nghĩa',
      description:
        'Mình sẵn sàng trao đổi về cơ hội Business Analyst, hợp tác sản phẩm hoặc tư vấn yêu cầu.',
      email: 'Email',
      phone: 'Điện thoại',
      location: 'Địa điểm',
      cta: 'Gửi Email',
    },
    footer: {
      rights: 'Bảo lưu mọi quyền.',
      built: 'Portfolio Business Analyst',
    },
    a11y: {
      toggleTheme: 'Chuyển giao diện',
      toggleLanguage: 'Đổi ngôn ngữ',
      openMenu: 'Mở menu',
      closeMenu: 'Đóng menu',
    },
  },
} as const

export type Translation = (typeof translations)[Locale]
