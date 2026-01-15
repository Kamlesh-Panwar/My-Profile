import React from "react";
import "./Project.css";

function Projects() {
  return (
    <div className="main" id="projects">
      <h1 className="project-title">Projects</h1>

      <div className="video-grid">
        <div className="video-card">
          <video className="video-player" src="/videos/Video1.mp4" controls />
          <h2>Digital Admin</h2>
          <div className="video-content">
            
            <p>Developed a robust and scalable web application using .NET Core 8, deployed on Microsoft Azure, with SQL Server as the backend database. The application follows modern architecture practices and provides secure, high-performance data processing with cloud hosting and monitoring.</p>
            <div>
              <h4>Key Features:</h4>
              <ul>
                <li>Built RESTful APIs using ASP.NET Core 8</li>
                <li>Implemented database design and optimization using SQL Server</li>
                <li>Used Entity Framework Core for data access</li>
                <li>Enabled Azure Application Insights for logging and monitoring</li>
                <li>Configured CI/CD pipelines using Azure DevOps for automated deployment</li>
                <li>Ensured high performance with asynchronous programming and caching</li>
                <li>Implemented secure configuration and secrets management in Azure</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="video-card">
          <video className="video-player" src="/videos/Video2.mp4" controls />
           <h2>UCCPlus</h2>
          <div className="video-content">
            <p>Developed a full-stack web application using Angular for the frontend and ASP.NET Core for the backend, hosted on Microsoft Azure, with SQL Server as the primary database. The application delivers a responsive user interface, secure RESTful APIs, and scalable cloud infrastructure to support high performance and reliability.</p>
            <div>
              <h4>Key Features:</h4>
              <ul>
                <li>Built dynamic and user-friendly UI with Angular, using reusable components, routing, and state management.</li>
                <li>Implemented RESTful APIs, business logic, and service layers with clean architecture and dependency injection.</li>
                <li>Designed relational schema, optimized queries, and used Entity Framework for data access and migrations.</li>
                <li>Implemented JWT-based login, role-based access control, and secure API communication.</li>
                <li>Configured Azure DevOps pipelines for automated build, testing, and deployment.</li>
                <li>Managed secrets and configurations using Azure services and HTTPS communication.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="video-card">
          <video className="video-player" src="/videos/Video3.mp4" controls />
          <h2>Plus Digital</h2>
          <div className="video-content">
            <p>Developed a scalable and secure cloud-based application using ASP.NET Core as the backend, hosted on Microsoft Azure. The solution uses Azure Functions for serverless and background processing, Azure Key Vault for secure secrets management, Redis for high-performance caching, SQL Server for relational data storage, and Azure DevOps for CI/CD automation. The system is designed for high availability, performance, and enterprise-grade security.</p>
            <div>
              <h4>Key Features:</h4>
              <ul>
                <li>Built RESTful APIs and business logic using clean architecture, dependency injection, and asynchronous programming.</li>
                <li>Implemented event-driven and scheduled background jobs for notifications, data processing, and integrations.</li>
                <li>Stored and managed connection strings, API keys, and secrets with managed identity and role-based access.</li>
                <li>Improved application performance and reduced database load using in-memory distributed caching.</li>
                <li>Designed normalized schemas, optimized queries, and used Entity Framework Core for data access.</li>
                <li>Deployed on Azure App Services with auto-scaling, load balancing, and environment-specific configurations.</li>
                <li>Configured build and release pipelines for automated testing, deployment, and version control.</li>
                <li>Implemented JWT authentication, role-based authorization, HTTPS, and logging with Azure Application Insights.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="video-card">
          <video className="video-player" src="/videos/Video4.mp4" controls />
          <h2>My Portfolio</h2>
          <div className="video-content">
            <p>Developed a responsive and interactive web application using HTML5, CSS3, and React.js. The project focuses on creating a modern user interface with reusable components, smooth navigation, and optimized performance across different devices and browsers.</p>
            <div>
              <h4>Key Features:</h4>
              <ul>
                <li>Built mobile-friendly layouts using CSS Flexbox/Grid and media queries.</li>
                <li>Created reusable and maintainable UI components for better scalability.</li>
                <li>Implemented state management and props to handle dynamic content updates.</li>
                <li>Used React Router for smooth single-page application (SPA) navigation</li>
                <li>Applied lazy loading and code splitting for faster page load times.</li>
                <li>Used custom CSS, animations, and transitions for enhanced user experience.</li>
                <li>Maintained clean code structure suitable for Git-based collaboration.</li>
              </ul>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
