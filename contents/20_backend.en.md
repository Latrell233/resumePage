# Backend & System Development Projects

## Remote Smart Companion Robot System (System Design & Backend Development)

### Overview (Context: STAR Method)
* **Project Background**: Developed a "Cloud-Edge-Device" collaborative architecture for a smart companion system, with the core backend platform handling safety monitoring for the elderly, data processing, alarm coordination, and mobile app interaction.
* **Challenges**: Required handling high concurrency and strict real-time scenarios (e.g., immediate fall detection response), ensuring data security and scalability, and integrating MQTT/HTTP multi-protocol communication.

### Key Actions
* **Architecture Design**: Selected Node.js/Express.js as the backend framework with a PostgreSQL database, adopting a layered architecture and Docker/Docker Compose containerization (including Nginx, EMQX MQTT broker).
* **Core Development**: Implemented one-to-one device binding logic using Sequelize ORM. Developed a real-time event reporting interface to receive fall events via HTTP POST, instantly creating alarm records and triggering MQTT notifications.
* **Security Mechanisms**: Integrated JWT multi-token authentication (user/device tokens) and used bcrypt for password hashing, implementing secure HTTP headers with Helmet.
* **Performance Optimization**: Designed database indexes and used transaction handling to ensure data consistency. Integrated EMQX MQTT broker for low-latency message pushing (designed `fall/detection/alert` topic).
* **Challenge Response**: Resolved multi-protocol synchronization issues between HTTP and MQTT using event queues and callbacks to prevent duplicate alarms.

### Core Results
* **System Performance**: API response time significantly optimized: event reporting interface achieved an average latency of **90.60ms** (target $\le$ 100ms), meeting real-time requirements.
* **Reliability**: Successfully supported **100+ simultaneous device connections**, with an end-to-end average latency of **382ms** for fall event processing. User authentication and device binding functions achieved **100% reliability**.
* **Project Value**: The system filled a gap in safety monitoring for the elderly living alone, ensuring the reliability of the overall solution.

## Real-time Parking Information System in Hong Kong

* **项目职责 | Role**: As a core developer, responsible for system architecture design, data collection & storage module development, real-time visualization implementation, and leading team collaboration & documentation.
* **技术栈 | Technologies**: JavaScript, Node-RED, MongoDB, RESTful API.
* **Data Processing**: 
    * **Collection**: Scheduled data scraping every 10 minutes using APIs from the Hong Kong Government Open Data Platform.
    * **Storage**: Deployed a MongoDB cluster via Docker, designing a document-based schema to store real-time vacancy information.
    * **Visualization**: Used the Node-RED Worldmap plugin to dynamically reflect parking status via color coding (Green/Orange/Red).
* **项目亮点 | Key Achievements**:
    * **High Real-time Performance**: Optimized data collection via multi-threaded asynchronous requests, ensuring update latency of **< 5 minutes**.
    * **Modular Architecture**: Designed a layered data flow (Collection → Storage → Processing → Display), improving system maintainability.
    * **UX Optimization**: Dashboard provided district-level vacancy analysis and **Top 5 available area recommendations**.

## ESP32 XiaoZhi Server Side (Server Development)
* **Time**: 2025.02
* **Tech Stack**: Python, webdriver, selenium, MySQL
* **Brief Responsibilities**: 
    * Analyzed dynamic web page structure and designed Python-based automated tools to crawl required data.
    * Designed and set up the project database, responsible for data management and maintenance.
    * Applied data science, NLP, and sentiment analysis techniques to mine and analyze the collected data.