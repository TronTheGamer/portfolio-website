"use client";

interface ProjectDiagramProps {
  projectId: number;
  className?: string;
}

export default function ProjectDiagram({
  projectId,
  className = 'w-full h-full',
}: ProjectDiagramProps) {
  switch (projectId) {
    case 1:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" className={className}>
          <defs>
            <linearGradient id="bg-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
          </defs>
          <rect width="600" height="360" fill="url(#bg-1)" />
          <g stroke="#334155" strokeWidth="1" opacity="0.4">
            <path d="M0 60 H600 M0 120 H600 M0 180 H600 M0 240 H600 M0 300 H600" />
            <path d="M100 0 V360 M200 0 V360 M300 0 V360 M400 0 V360 M500 0 V360" />
          </g>
          <rect x="70" y="70" width="190" height="220" rx="12" fill="#0f293a" stroke="#06b6d4" strokeWidth="2.5" />
          <text x="165" y="102" fill="#67e8f9" fontFamily="monospace" fontSize="14" textAnchor="middle" fontWeight="bold">MAP_A (ROOM 1)</text>
          <rect x="110" y="130" width="45" height="60" fill="#164e63" stroke="#22d3ee" strokeWidth="1.5" />
          <rect x="180" y="190" width="50" height="50" fill="#164e63" stroke="#22d3ee" strokeWidth="1.5" />
          <rect x="340" y="70" width="190" height="220" rx="12" fill="#1e1b3a" stroke="#a855f7" strokeWidth="2.5" />
          <text x="435" y="102" fill="#d8b4fe" fontFamily="monospace" fontSize="14" textAnchor="middle" fontWeight="bold">MAP_B (ROOM 2)</text>
          <rect x="375" y="140" width="55" height="45" fill="#3b0764" stroke="#c084fc" strokeWidth="1.5" />
          <rect x="445" y="210" width="50" height="50" fill="#3b0764" stroke="#c084fc" strokeWidth="1.5" />
          <path d="M250 180 C285 180, 315 180, 350 180" stroke="#f43f5e" strokeWidth="4" strokeDasharray="6 4" />
          <circle cx="260" cy="180" r="14" fill="#f43f5e" opacity="0.25" />
          <circle cx="260" cy="180" r="7" fill="#fb7185" />
          <circle cx="340" cy="180" r="14" fill="#f43f5e" opacity="0.25" />
          <circle cx="340" cy="180" r="7" fill="#fb7185" />
          <text x="300" y="156" fill="#fda4af" fontFamily="monospace" fontSize="12" textAnchor="middle">TF2 WORMHOLE</text>
          <circle cx="215" cy="150" r="12" fill="#22c55e" stroke="#bbf7d0" strokeWidth="2" />
          <path d="M215 150 L232 150" stroke="#bbf7d0" strokeWidth="2.5" />
          <text x="300" y="330" fill="#94a3b8" fontFamily="monospace" fontSize="13" textAnchor="middle">ROS2 Humble • Nav2 • SLAM Toolbox • SQLite3</text>
        </svg>
      );
    case 2:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" className={className}>
          <rect width="600" height="360" fill="#090d16" />
          <rect x="45" y="36" width="510" height="288" rx="12" fill="#111827" stroke="#334155" strokeWidth="2" />
          <rect x="45" y="36" width="510" height="34" rx="12" fill="#1e293b" />
          <circle cx="72" cy="53" r="6" fill="#ef4444" />
          <circle cx="94" cy="53" r="6" fill="#f59e0b" />
          <circle cx="116" cy="53" r="6" fill="#22c55e" />
          <text x="300" y="58" fill="#94a3b8" fontFamily="monospace" fontSize="13" textAnchor="middle">yaduraj@posix-shell: ~/src</text>
          <g fontFamily="monospace" fontSize="14">
            <text x="70" y="102" fill="#22d3ee">$ ./mysh --posix</text>
            <text x="70" y="132" fill="#a7f3d0">mysh&gt; ps -ef | grep ros2 &gt; procs.log</text>
            <text x="70" y="162" fill="#94a3b8">[fork] pid=4182 -&gt; execvp(&quot;ps&quot;)</text>
            <text x="70" y="190" fill="#94a3b8">[pipe] fd[1] -&gt; fd[0] | execvp(&quot;grep&quot;)</text>
            <text x="70" y="218" fill="#94a3b8">[dup2] stdout -&gt; procs.log (O_WRONLY)</text>
            <text x="70" y="252" fill="#a7f3d0">mysh&gt; echo $?</text>
            <text x="70" y="280" fill="#fbbf24">0</text>
            <rect x="85" y="268" width="9" height="16" fill="#22d3ee" />
          </g>
        </svg>
      );
    case 3:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" className={className}>
          <rect width="600" height="360" fill="#0f172a" />
          <rect x="55" y="95" width="160" height="150" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="135" y="130" fill="#7dd3fc" fontFamily="monospace" fontSize="14" textAnchor="middle" fontWeight="bold">WEB CLIENT</text>
          <rect x="80" y="150" width="110" height="24" rx="4" fill="#0284c7" opacity="0.4" />
          <text x="135" y="166" fill="#e0f2fe" fontFamily="monospace" fontSize="11" textAnchor="middle">/cmd_vel (JSON)</text>
          <rect x="80" y="186" width="110" height="24" rx="4" fill="#0284c7" opacity="0.4" />
          <text x="135" y="202" fill="#e0f2fe" fontFamily="monospace" fontSize="11" textAnchor="middle">/odom Telemetry</text>
          <path d="M220 155 H375" stroke="#a855f7" strokeWidth="3" strokeDasharray="8 5" />
          <path d="M220 185 H375" stroke="#22c55e" strokeWidth="3" strokeDasharray="8 5" />
          <rect x="245" y="110" width="110" height="28" rx="14" fill="#3b0764" stroke="#c084fc" strokeWidth="1.5" />
          <text x="300" y="128" fill="#e9d5ff" fontFamily="monospace" fontSize="12" textAnchor="middle">ws://:8765</text>
          <rect x="385" y="95" width="160" height="150" rx="12" fill="#1e293b" stroke="#22c55e" strokeWidth="2.5" />
          <text x="465" y="130" fill="#86efac" fontFamily="monospace" fontSize="14" textAnchor="middle" fontWeight="bold">TURTLEBOT3</text>
          <circle cx="465" cy="182" r="34" fill="#14532d" stroke="#4ade80" strokeWidth="2" />
          <circle cx="465" cy="182" r="8" fill="#4ade80" />
          <path d="M465 182 L490 164" stroke="#bbf7d0" strokeWidth="2.5" />
          <text x="300" y="310" fill="#94a3b8" fontFamily="monospace" fontSize="13" textAnchor="middle">Python • ROS2 • Nav2 • WebSocket Bridge</text>
        </svg>
      );
    case 4:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" className={className}>
          <rect width="600" height="360" fill="#110f1a" />
          <text x="300" y="52" fill="#fbbf24" fontFamily="monospace" fontSize="18" textAnchor="middle" fontWeight="bold">RV32I 5-STAGE PIPELINE</text>
          <g fontFamily="monospace" fontSize="13" textAnchor="middle">
            <rect x="40" y="105" width="88" height="110" rx="8" fill="#1e1b2e" stroke="#f59e0b" strokeWidth="2" />
            <text x="84" y="145" fill="#fde68a" fontWeight="bold">IF</text>
            <text x="84" y="170" fill="#cbd5e1" fontSize="11">PC / IMEM</text>
            <rect x="148" y="105" width="88" height="110" rx="8" fill="#1e1b2e" stroke="#06b6d4" strokeWidth="2" />
            <text x="192" y="145" fill="#a5f3fc" fontWeight="bold">ID</text>
            <text x="192" y="170" fill="#cbd5e1" fontSize="11">RegFile</text>
            <rect x="256" y="105" width="88" height="110" rx="8" fill="#1e1b2e" stroke="#e11d48" strokeWidth="2" />
            <text x="300" y="145" fill="#fda4af" fontWeight="bold">EX</text>
            <text x="300" y="170" fill="#cbd5e1" fontSize="10">Kogge-Stone</text>
            <text x="300" y="186" fill="#cbd5e1" fontSize="10">Booth Mult</text>
            <rect x="364" y="105" width="88" height="110" rx="8" fill="#1e1b2e" stroke="#a855f7" strokeWidth="2" />
            <text x="408" y="145" fill="#e9d5ff" fontWeight="bold">MEM</text>
            <text x="408" y="170" fill="#cbd5e1" fontSize="11">DMEM</text>
            <rect x="472" y="105" width="88" height="110" rx="8" fill="#1e1b2e" stroke="#22c55e" strokeWidth="2" />
            <text x="516" y="145" fill="#bbf7d0" fontWeight="bold">WB</text>
            <text x="516" y="170" fill="#cbd5e1" fontSize="11">Writeback</text>
          </g>
          <g stroke="#94a3b8" strokeWidth="2">
            <path d="M128 160 H148 M236 160 H256 M344 160 H364 M452 160 H472" />
          </g>
          <path d="M516 215 V255 H192 V215" fill="none" stroke="#22c55e" strokeWidth="2" strokeDasharray="5 4" />
          <text x="300" y="310" fill="#94a3b8" fontFamily="monospace" fontSize="13" textAnchor="middle">Verilog HDL • Xilinx Vivado • GTKWave</text>
        </svg>
      );
    case 5:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" className={className}>
          <rect width="600" height="360" fill="#0d131a" />
          <g stroke="#22d3ee" strokeWidth="3.5" strokeLinecap="round">
            <circle cx="155" cy="95" r="16" fill="#164e63" />
            <path d="M155 111 L150 185" />
            <path d="M152 130 L120 165 M152 130 L186 158" />
            <path d="M150 185 L122 245 L108 275 M150 185 L182 238 L205 275" />
          </g>
          <rect x="255" y="75" width="295" height="205" rx="10" fill="#111827" stroke="#334155" strokeWidth="2" />
          <path d="M275 180 Q320 100 365 180 T455 180 T530 180" fill="none" stroke="#a855f7" strokeWidth="3" />
          <path d="M275 190 Q325 250 375 190 T475 190 T530 190" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="402" y="102" fill="#e2e8f0" fontFamily="monospace" fontSize="12" textAnchor="middle">JOINT KINEMATICS (deg)</text>
          <text x="300" y="322" fill="#94a3b8" fontFamily="monospace" fontSize="13" textAnchor="middle">OpenCap • Blender • Python Motion Analysis</text>
        </svg>
      );
    case 6:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" className={className}>
          <rect width="600" height="360" fill="#111318" />
          <rect x="60" y="85" width="175" height="165" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="2.5" />
          <text x="147" y="128" fill="#93c5fd" fontFamily="monospace" fontSize="15" textAnchor="middle" fontWeight="bold">STM32-F407G</text>
          <text x="147" y="155" fill="#cbd5e1" fontFamily="monospace" fontSize="11" textAnchor="middle">ARM Cortex-M4</text>
          <text x="147" y="185" fill="#60a5fa" fontFamily="monospace" fontSize="11" textAnchor="middle">Embedded C / HAL</text>
          <path d="M235 145 H355" stroke="#fbbf24" strokeWidth="3" />
          <path d="M235 185 H355" stroke="#22c55e" strokeWidth="3" />
          <text x="295" y="135" fill="#fde68a" fontFamily="monospace" fontSize="11" textAnchor="middle">I2C SCL</text>
          <text x="295" y="205" fill="#bbf7d0" fontFamily="monospace" fontSize="11" textAnchor="middle">I2C SDA</text>
          <rect x="355" y="85" width="185" height="165" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="447" y="122" fill="#fcd34d" fontFamily="monospace" fontSize="15" textAnchor="middle" fontWeight="bold">INA219</text>
          <text x="447" y="155" fill="#e2e8f0" fontFamily="monospace" fontSize="13" textAnchor="middle">V: 12.40 V</text>
          <text x="447" y="180" fill="#e2e8f0" fontFamily="monospace" fontSize="13" textAnchor="middle">I:  1.85 A</text>
          <text x="447" y="205" fill="#fb7185" fontFamily="monospace" fontSize="14" textAnchor="middle" fontWeight="bold">P: 22.94 W</text>
          <text x="300" y="312" fill="#94a3b8" fontFamily="monospace" fontSize="13" textAnchor="middle">STM32-F407 • INA219 • I2C Power Telemetry</text>
        </svg>
      );
    case 7:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" className={className}>
          <rect width="600" height="360" fill="#0e1416" />
          <rect x="75" y="55" width="450" height="230" rx="8" fill="#111b1e" stroke="#334155" strokeWidth="2" />
          <path d="M125 245 V95 H205 V245 H285 V95 H365 V200" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="7 5" />
          <rect x="415" y="120" width="70" height="80" rx="6" fill="#27272a" stroke="#ef4444" strokeWidth="2" />
          <text x="450" y="165" fill="#fca5a5" fontFamily="monospace" fontSize="11" textAnchor="middle">OBSTACLE</text>
          <circle cx="365" cy="200" r="24" fill="#0f766e" stroke="#2dd4bf" strokeWidth="2.5" />
          <path d="M389 200 L412 182 M389 200 L412 218" stroke="#5eead4" strokeWidth="2" strokeDasharray="3 3" />
          <text x="365" y="204" fill="#ffffff" fontFamily="monospace" fontSize="11" textAnchor="middle" fontWeight="bold">BOT</text>
          <text x="300" y="324" fill="#94a3b8" fontFamily="monospace" fontSize="13" textAnchor="middle">Arduino Mega • Ultrasonic Array • +15% Efficiency</text>
        </svg>
      );
    default:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" className={className}>
          <rect width="600" height="360" fill="#0d0f18" />
          <polygon points="300,155 150,300 450,300" fill="#06b6d4" opacity="0.14" />
          <g stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.6">
            <line x1="300" y1="155" x2="180" y2="290" />
            <line x1="300" y1="155" x2="300" y2="295" />
            <line x1="300" y1="155" x2="420" y2="290" />
          </g>
          <g stroke="#94a3b8" strokeWidth="4">
            <line x1="210" y1="110" x2="390" y2="170" />
            <line x1="210" y1="170" x2="390" y2="110" />
            <line x1="300" y1="80" x2="300" y2="190" />
          </g>
          <g fill="#1e293b" stroke="#f43f5e" strokeWidth="2.5">
            <circle cx="210" cy="110" r="18" />
            <circle cx="390" cy="110" r="18" />
            <circle cx="210" cy="170" r="18" />
            <circle cx="390" cy="170" r="18" />
            <circle cx="300" cy="80" r="18" />
            <circle cx="300" cy="190" r="18" />
          </g>
          <rect x="275" y="122" width="50" height="36" rx="6" fill="#e11d48" stroke="#fda4af" strokeWidth="2" />
          <text x="300" y="144" fill="#ffffff" fontFamily="monospace" fontSize="11" textAnchor="middle" fontWeight="bold">APM2</text>
          <text x="300" y="330" fill="#94a3b8" fontFamily="monospace" fontSize="13" textAnchor="middle">APM2.0 • A2212 BLDC • Garmin Lite V3 LiDAR</text>
        </svg>
      );
  }
}
