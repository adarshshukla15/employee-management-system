
  const employees=[
    {
      "id": 1,
      "firstName": "Amit",
      "email": "e1@e.com",
      "password": "123",
      "taskCount": {
        "active": 1,
        "newTask": 1,
        "completed": 1,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Prepare Report",
          "taskDate": "2023-01-10",
          "taskDescription": "Prepare the monthly sales report.",
          "category": "Reporting"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Team Meeting",
          "taskDate": "2023-01-12",
          "taskDescription": "Attend the team meeting.",
          "category": "Meeting"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Client Follow-up",
          "taskDate": "2023-01-15",
          "taskDescription": "Follow-up with client regarding feedback.",
          "category": "Client Work"
        }
      ]
    },
    {
      "id": 2,
      "firstName": "Rahul",
      "email": "employee2@example.com",
      "password": "123",
      "taskCount": {
        "active": 2,
        "newTask": 1,
        "completed": 1,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Design Mockup",
          "taskDate": "2023-02-01",
          "taskDescription": "Create a mockup for the new product.",
          "category": "Design"
        },
        {
          "active": true,
          "newTask": false,
          "completed": false,
          "failed": false,
          "taskTitle": "Code Review",
          "taskDate": "2023-02-03",
          "taskDescription": "Review code submitted by the development team.",
          "category": "Development"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Documentation",
          "taskDate": "2023-02-05",
          "taskDescription": "Update project documentation.",
          "category": "Documentation"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Bug Fix",
          "taskDate": "2023-02-07",
          "taskDescription": "Fix reported bugs in the application.",
          "category": "Maintenance"
        }
      ]
    },
    {
      "id": 3,
      "firstName": "Vikram",
      "email": "employee3@example.com",
      "password": "123",
      "taskCount": {
        "active": 1,
        "newTask": 1,
        "completed": 1,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Market Analysis",
          "taskDate": "2023-03-01",
          "taskDescription": "Analyze market trends for the upcoming quarter.",
          "category": "Analysis"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Client Call",
          "taskDate": "2023-03-05",
          "taskDescription": "Attend a conference call with a client.",
          "category": "Communication"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Inventory Check",
          "taskDate": "2023-03-10",
          "taskDescription": "Perform an inventory check.",
          "category": "Operations"
        },
      ]
    }
  ];
    const admin=[{
      "id": 1,
      "email": "admin@me.com",
      "password": "123"
    }
];

export const setLocalStorage=()=>{
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage=()=>{
    const employees= JSON.parse(localStorage.getItem('employees'))
    const admin= JSON.parse(localStorage.getItem('admin'))

    return{employees,admin}

}
  
  