localStorage.clear()

const employees = [
  {
    "id": 1,
    "firstName": "Arjun",
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "taskNumber": 2,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Fix login bug",
        "taskDescription": "Resolve the issue with login form validation.",
        "taskDate": "2025-09-28",
        "category": "Development"
      },
      {
        "active": false,
        "taskNumber": 1,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Update user profile page",
        "taskDescription": "Redesign the layout of the profile section.",
        "taskDate": "2025-09-25",
        "category": "Design"
      },
      {
        "active": false,
        "taskNumber": 3,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Prepare API documentation",
        "taskDescription": "Write detailed docs for authentication APIs.",
        "taskDate": "2025-09-20",
        "category": "Documentation"
      }
    ],
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "faild":2
    }
  },
  {
    "id": 2,
    "firstName": "Rohan",
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "taskNumber": 2,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Test payment gateway",
        "taskDescription": "Perform unit and integration testing for Razorpay flow.",
        "taskDate": "2025-09-27",
        "category": "Testing"
      },
      {
        "active": false,
        "taskNumber": 1,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Deploy staging server",
        "taskDescription": "Set up the staging server on AWS.",
        "taskDate": "2025-09-22",
        "category": "Deployment"
      },
      {
        "active": false,
        "taskNumber": 3,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Research new UI framework",
        "taskDescription": "Evaluate Tailwind CSS v4 for compatibility.",
        "taskDate": "2025-09-18",
        "category": "Research"
      }
    ],
    "taskCount": {
      "active": 1,
      "newTask": 3,
      "completed": 1,
      "failed":2,
    }
  },
  {
    "id": 3,
    "firstName": "Priya",
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "taskNumber": 2,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Write unit tests",
        "taskDescription": "Add Jest unit tests for authentication module.",
        "taskDate": "2025-09-28",
        "category": "Testing"
      },
      {
        "active": false,
        "taskNumber": 1,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Optimize database queries",
        "taskDescription": "Improve MongoDB queries performance.",
        "taskDate": "2025-09-21",
        "category": "Development"
      },
      {
        "active": false,
        "taskNumber": 3,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Create user survey",
        "taskDescription": "Design feedback form for end users.",
        "taskDate": "2025-09-19",
        "category": "Research"
      }
    ],
    "taskCount": {
      "active": 1,
      "newTask": 4,
      "completed": 2,
      "failed":2,
    }
  },
  {
    "id": 4,
    "firstName": "Sneha",
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "taskNumber": 2,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Frontend bug fixing",
        "taskDescription": "Fix CSS responsiveness issues on dashboard.",
        "taskDate": "2025-09-29",
        "category": "Design"
      },
      {
        "active": false,
        "taskNumber": 1,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Integrate chat feature",
        "taskDescription": "Add Socket.IO real-time chat support.",
        "taskDate": "2025-09-23",
        "category": "Development"
      },
      {
        "active": false,
        "taskNumber": 3,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Prepare test cases",
        "taskDescription": "Create QA checklist for new release.",
        "taskDate": "2025-09-20",
        "category": "Testing"
      }
    ],
    "taskCount": {
      "active": 4,
      "newTask":11,
      "completed": 2,
      "failed":2,
    }
  },
  {
    "id": 5,
    "firstName": "Vikram",
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "taskNumber": 2,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Database backup",
        "taskDescription": "Automate daily MongoDB backup script.",
        "taskDate": "2025-09-28",
        "category": "Database"
      },
      {
        "active": false,
        "taskNumber": 1,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Fix API endpoints",
        "taskDescription": "Resolve 404 issues in product APIs.",
        "taskDate": "2025-09-24",
        "category": "Development"
      },
      {
        "active": false,
        "taskNumber": 3,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Update test environment",
        "taskDescription": "Upgrade Node.js version on testing server.",
        "taskDate": "2025-09-19",
        "category": "Deployment"
      }
    ],
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed":2,
    }
  }
];


const admin = [
  {
    "id": 1,
    "firstName": "Ananya",
    "email": "admin@example.com",
    "password": "123"
  }
];



export const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees) )
    localStorage.setItem('admin',JSON.stringify(admin) )
}
export const getLocalStorage=()=>{
   const employees=  JSON.parse(localStorage.getItem('employees'))
    // getting data from local Storage 
    // console.log(JSON.parse(data))
    // getting data from Admin 
    const admin  = JSON.parse(localStorage.getItem('admin'))
    // console.log(employees, admin)
  return {employees, admin}
}