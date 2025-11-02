

const employees = [
  {
    "id": 1,
    "name": "Aarav",
    "email": "e@e.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "completed": 2,
      "failed": 0,
      "newTask": 1
    },
    "tasks": [
      {
        "taskNumber": 1,
        "taskTitle": "Design Homepage Banner",
        "taskDescription": "Create a new responsive homepage banner for the Diwali sale.",
        "taskDate": "2025-10-29",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 2,
        "taskTitle": "Fix Navigation Bug",
        "taskDescription": "Resolve mobile navbar dropdown issue.",
        "taskDate": "2025-10-26",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskNumber": 3,
        "taskTitle": "Add Product Images",
        "taskDescription": "Upload 20 new product images to CMS.",
        "taskDate": "2025-10-30",
        "category": "Content",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 4,
        "taskTitle": "Team Meeting Notes",
        "taskDescription": "Summarize updates and action items from the weekly meeting.",
        "taskDate": "2025-10-28",
        "category": "Management",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "name": "Priya Sharma",
    "email": "employee2@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "completed": 1,
      "failed": 1,
      "newTask": 2
    },
    "tasks": [
      {
        "taskNumber": 1,
        "taskTitle": "Write Blog Draft",
        "taskDescription": "Create a draft for the 'Top 10 Startup Trends' blog.",
        "taskDate": "2025-10-27",
        "category": "Content",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 2,
        "taskTitle": "Optimize Landing Page",
        "taskDescription": "Improve loading speed and fix layout issues.",
        "taskDate": "2025-10-25",
        "category": "SEO",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskNumber": 3,
        "taskTitle": "Client Call",
        "taskDescription": "Discuss requirements with the marketing client.",
        "taskDate": "2025-10-28",
        "category": "Communication",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 4,
        "taskTitle": "Update Case Studies",
        "taskDescription": "Add 3 new case studies to the portfolio section.",
        "taskDate": "2025-10-30",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "taskNumber": 5,
        "taskTitle": "Social Media Analytics",
        "taskDescription": "Prepare a performance report for October campaigns.",
        "taskDate": "2025-10-31",
        "category": "Marketing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 3,
    "name": "Rohan",
    "email": "employee3@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "completed": 1,
      "failed": 0,
      "newTask": 1
    },
    "tasks": [
      {
        "taskNumber": 1,
        "taskTitle": "System Backup",
        "taskDescription": "Perform complete system backup and verify integrity.",
        "taskDate": "2025-10-25",
        "category": "IT Support",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskNumber": 2,
        "taskTitle": "Database Migration",
        "taskDescription": "Migrate user data to new MongoDB cluster.",
        "taskDate": "2025-10-29",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 3,
        "taskTitle": "Error Logging System",
        "taskDescription": "Set up error tracking with Sentry integration.",
        "taskDate": "2025-10-28",
        "category": "DevOps",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "name": "Neha",
    "email": "employee4@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "completed": 1,
      "failed": 1,
      "newTask": 1
    },
    "tasks": [
      {
        "taskNumber": 1,
        "taskTitle": "Campaign Planning",
        "taskDescription": "Plan digital marketing strategy for next quarter.",
        "taskDate": "2025-10-24",
        "category": "Marketing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskNumber": 2,
        "taskTitle": "Budget Report",
        "taskDescription": "Prepare expense and ROI report for management.",
        "taskDate": "2025-10-27",
        "category": "Finance",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 3,
        "taskTitle": "Vendor Follow-up",
        "taskDescription": "Contact vendors for billing clarifications.",
        "taskDate": "2025-10-28",
        "category": "Operations",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "taskNumber": 4,
        "taskTitle": "Training Session",
        "taskDescription": "Conduct workshop on team communication tools.",
        "taskDate": "2025-10-29",
        "category": "HR",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "name": "Ishaan",
    "email": "employee5@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "completed": 1,
      "failed": 1,
      "newTask": 1
    },
    "tasks": [
      {
        "taskNumber": 1,
        "taskTitle": "Customer Feedback",
        "taskDescription": "Collect feedback from premium customers.",
        "taskDate": "2025-10-25",
        "category": "Support",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskNumber": 2,
        "taskTitle": "Update Help Center",
        "taskDescription": "Revise FAQs and add new troubleshooting guides.",
        "taskDate": "2025-10-27",
        "category": "Documentation",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 3,
        "taskTitle": "Performance Review",
        "taskDescription": "Prepare performance summary for Q3.",
        "taskDate": "2025-10-30",
        "category": "HR",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 4,
        "taskTitle": "Internal Newsletter",
        "taskDescription": "Design layout for upcoming company newsletter.",
        "taskDate": "2025-10-31",
        "category": "Communication",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  }
];

const admin = {
  "id": 1,
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "123"
};



export const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage=()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees,admin}
    
    // console.log(employees,admin)
    // localStorage.getItem('admin',JSON.stringify(admin))
}



