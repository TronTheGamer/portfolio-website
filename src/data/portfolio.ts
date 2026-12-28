export interface ProfileData {
  name: string;
  tagline: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  quote: string;
  summary: string;
  avatarUrl: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  detail: string;
}

export interface EducationItem {
  id: number;
  degree: string;
  college: string;
  location: string;
  period: string;
  cgpa: string;
  coursework: string[];
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ProjectItem {
  id: number;
  title: string;
  period: string;
  imageUrl: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
}

export const profileData: ProfileData = {
  name: 'Yaduraj Jagadeesan',
  tagline: 'Robotics Firmware Engineer • Embedded Systems • Autonomous Robotics • VLSI',
  location: 'Kannur, Kerala, India',
  email: 'yadu1raj@gmail.com',
  github: 'https://github.com/TronTheGamer',
  linkedin: 'https://www.linkedin.com/in/yaduraj-jagadeesan',
  quote: 'Passionate about embedded systems, autonomous robotics, VLSI and real-time control solutions.',
  summary:
    'Robotics Firmware Engineer with 6+ years of Linux-based development experience in real-time systems, control theory, and embedded hardware. Proven track record delivering robust control firmware using STM32, ROS2, QT, and reinforcement learning. Adept in Verilog-based processor design, sensor fusion, and simulation environments using MATLAB and Simulink.',
  avatarUrl: '/profile.jpg',
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'C/C++', 'Embedded C', 'Java', 'Dart'],
  },
  {
    category: 'Hardware & Firmware',
    items: ['STM32', 'Verilog HDL', 'SystemVerilog', 'ARM Cortex-M', 'RTOS'],
  },
  {
    category: 'Protocols',
    items: ['UART', 'SPI', 'I2C', 'CAN', 'AHB', 'AXI'],
  },
  {
    category: 'Tools',
    items: [
      'MATLAB',
      'Simulink',
      'Git',
      'Docker',
      'Quartus',
      'ModelSim',
      'Vivado',
      'Eagle',
      'LTSpice',
      'Logic Analyzer',
      'Oscilloscope',
    ],
  },
  {
    category: 'Libraries & Frameworks',
    items: ['ROS2', 'Navigation2', 'SLAM Toolbox', 'Pandas', 'NumPy', 'RL Toolbox'],
  },
  {
    category: 'Operating Systems',
    items: ['Embedded Linux', 'Ubuntu', 'Windows'],
  },
];

export const achievements: AchievementItem[] = [
  {
    title: 'Patent Publication',
    detail: 'VIT, Vellore — Indian Patent Office Application No: 202441028168 (Inverse RL for Active Suspension Control)',
  },
  {
    title: 'International Rover Design Challenge 2021',
    detail: '1st Prize Winners',
  },
  {
    title: 'NUS Robotics Workshop Certificate',
    detail: 'National University of Singapore (NUS)',
  },
  {
    title: 'RTL Design and Verification Internship',
    detail: 'Maven Silicon',
  },
  {
    title: 'Verilog-HDL Certification',
    detail: 'Maven Silicon',
  },
];

export const educationItems: EducationItem[] = [
  {
    id: 1,
    degree: 'B.Tech in Electrical and Electronics Engineering',
    college: 'Vellore Institute of Technology',
    location: 'Vellore, Tamil Nadu, India',
    period: 'Aug 2020 – May 2024',
    cgpa: '8.8 / 10',
    coursework: [
      'Robotics and Control',
      'Embedded Systems Design',
      'Control Systems Design',
      'VLSI Design',
      'FPGA Programming',
      'Power Electronics',
      'Python',
      'C / C++',
      'Java',
      'x86 & ARM-Assembly',
      'Xilinx Vivado',
      'Microcontroller and Microprocessor',
    ],
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    id: 1,
    role: 'Embedded Software Engineer',
    company: 'COMRADO Aerospace Pvt. Ltd.',
    period: 'June 2025 – Present',
    location: 'ARTPARK, IISc Bangalore',
    highlights: [
      'Architected and implemented a real-time drone simulation framework with accurate flight dynamics modeling and responsive control interfaces, delivering a high-immersion training environment for high-maneuverability pilot operations.',
      'Designed and developed thermal camera firmware enabling real-time video streaming and in-flight lens switching via a remote Ground Control System (GCS); integrated the solution into a custom Linux-based embedded OS for production drone deployment.',
      'Engineered a vision-based target acquisition and object tracking system by integrating optimized GStreamer pipelines within the GCS, enabling real-time monitoring and tracking.',
    ],
  },
  {
    id: 2,
    role: 'Robotics Firmware Engineer',
    company: 'Algobotix Pvt. Ltd.',
    period: 'Sep 2024 – Feb 2025',
    location: 'ARTPARK, IISc Bangalore',
    highlights: [
      'Developed control firmware for STM32 ARM Cortex-M MCUs for drone fleet management integrated with Unmanned Traffic Management (UTM) systems.',
      'Integrated sensor fusion pipelines (GPS, optical flow, LiDAR, barometer) with PX4 and ArduPilot stacks via MAVLink.',
      'Resolved critical communication bottlenecks between drone ECUs and UTM backend, improving reliability under mission conditions.',
    ],
  },
  {
    id: 3,
    role: 'Undergraduate Research Assistant',
    company: 'Vellore Institute of Technology',
    period: 'Aug 2022 – May 2024',
    location: 'Vellore, TN, India',
    highlights: [
      'Published a Patent for an innovative Inverse Reinforcement Learning approach for Active Suspension System control, enhancing ride quality and comfort by 10%–20% compared to PID/LQR (Indian Patent Office Application No: 202441028168).',
      'Designed and implemented Smart Controllers using RL algorithms (PPO, SAC, DDPG) to optimize nonlinear mechanical and electrical systems, improving tracking and voltage utilization by 5%–10%.',
      'Implemented Deep Reinforcement Learning algorithms (PPO, DDPG, SAC) for low-level electronic control systems (Rotary Flexible Joint, Inverted Pendulum) via MATLAB / RL Toolbox, Simulink, and Quanser QUARC.',
    ],
  },
  {
    id: 4,
    role: 'RTL Design and Verification Intern',
    company: 'Maven Silicon (Remote)',
    period: 'May 2023 – Jul 2023',
    location: 'Bengaluru, KA, India',
    highlights: [
      'Designed and implemented the AHB to APB Bridge for ARM architecture MPU using Verilog HDL and SystemVerilog, leveraging Quartus Prime and ModelSim with thorough validation.',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: 'ROS2 Multi-Map Manager [On-going]',
    period: 'May 2025 – Present',
    imageUrl: 'https://picsum.photos/seed/ros2map/600/400',
    description:
      'Developed a ROS2 Humble-compatible map_manager package enabling real-time map swapping for multi-room navigation using TF2, SQLite proximity "wormhole" detection, Navigation2, SLAM Toolbox, and Gazebo TurtleBot3 simulation.',
    techStack: ['ROS2', 'TF2', 'SQLite3', 'Nav2', 'SLAM Toolbox'],
    githubUrl: 'https://github.com/TronTheGamer/ros2-multi-map',
  },
  {
    id: 2,
    title: 'POSIX Compliant Shell [On-going]',
    period: 'Mar. 2025 – Present',
    imageUrl: 'https://picsum.photos/seed/posixshell/600/400',
    description:
      'Developed a POSIX-compliant shell in C++ supporting core BASH-like capabilities, Linux process management, and file handling.',
    techStack: ['C++', 'Linux Processes', 'File-Management'],
    githubUrl: 'https://github.com/TronTheGamer/codecrafters-build-your-own-shell',
  },
  {
    id: 3,
    title: 'ROS2 WebSocket Server',
    period: 'Mar. 2025 – Present',
    imageUrl: 'https://picsum.photos/seed/ros2ws/600/400',
    description:
      'Created a WebSocket-based ROS2 interface in Python to remotely control and monitor TurtleBot3 robots with Nav2 integration.',
    techStack: ['Python', 'ROS2', 'Nav2', 'WebSocket'],
    githubUrl: 'https://github.com/TronTheGamer/ROS2_websocket_server',
  },
  {
    id: 4,
    title: 'RV32I RISC-V Processor [On-going]',
    period: 'Feb. 2025 – Present',
    imageUrl: 'https://picsum.photos/seed/riscv/600/400',
    description:
      'Designed a 5-stage pipelined RV32I RISC-V processor in Verilog featuring a Kogge-Stone Adder and Booth Multiplier, verified in Vivado and GTKWave.',
    techStack: ['Verilog', 'Vivado', 'GTKWave'],
  },
  {
    id: 5,
    title: 'Gait Analysis Pipeline',
    period: 'Dec. 2023',
    imageUrl: 'https://picsum.photos/seed/gait/600/400',
    description:
      'Built a motion-capture pipeline using OpenCap, Blender, and Python to analyze patient gait kinematics with visual plots.',
    techStack: ['OpenCap', 'Blender', 'Python'],
  },
  {
    id: 6,
    title: 'Electronic Wattmeter',
    period: 'Jul. 2023 – Dec. 2023',
    imageUrl: 'https://picsum.photos/seed/wattmeter/600/400',
    description:
      'Engineered a Power, Voltage, and Current measurement device by interfacing STM32-F407G and an INA219 sensor over I2C.',
    techStack: ['STM32-F407', 'Embedded C', 'ARM', 'I2C', 'C/C++'],
  },
  {
    id: 7,
    title: 'Smart Room Cleaning Bot',
    period: 'Jul. 2023 – Dec. 2023',
    imageUrl: 'https://picsum.photos/seed/cleanbot/600/400',
    description:
      'Designed and implemented an autonomous room-cleaning robot with a custom navigation algorithm using Arduino Mega, ultrasonic sensors, and a motor driver shield, improving cleaning efficiency by 15%.',
    techStack: ['Arduino', 'Ultrasonic Sensor', 'C/C++'],
  },
  {
    id: 8,
    title: 'Hexacopter',
    period: 'Jul. 2022 – Dec. 2022',
    imageUrl: 'https://picsum.photos/seed/hexacopter/600/400',
    description:
      'Constructed a Hexacopter with APM2.0 flight controller, A2212 BLDC motors, FlySky FS-16x radio, and a Garmin Lite V3 LiDAR pan-tilt point-mapping mechanism.',
    techStack: ['APM2.0', 'UART', 'MUX', 'LiDAR'],
  },
];
