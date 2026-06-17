const env = require('../config/env')

const authUserExample = {
  id: '0e1d45f8-64b5-4890-9c33-ec7ccf4a8bb7',
  username: 'crisant',
  name: 'Master Admin',
  email: 'crisant@vehicledata.local',
  phone: null,
  role: 'admin',
  status: 'active',
}

const profileExample = {
  ...authUserExample,
  createdAt: '2026-06-16T10:00:00.000Z',
  updatedAt: '2026-06-16T10:00:00.000Z',
}

const employeeExample = {
  id: 'b8b52d8e-9df9-4b6f-98f7-f59ee445e0cd',
  username: 'employee1',
  name: 'Employee One',
  email: 'employee1@example.com',
  phone: '9876543210',
  role: 'user',
  status: 'active',
  createdAt: '2026-06-16T10:00:00.000Z',
  updatedAt: '2026-06-16T10:00:00.000Z',
}

const employeeInputExample = {
  name: 'Employee One',
  email: 'employee1@example.com',
  username: 'employee1',
  password: 'Password@123',
  phone: '9876543210',
  status: 'active',
}

const dashboardSummaryExample = {
  totalVehicles: 39,
  activeVehicles: 34,
  renewalsDueSoon: 5,
  inMaintenance: 3,
}

const renewalExample = {
  id: '617d4f20-87a2-4e1c-9717-284f1b5d3329',
  vehicleId: '06ee1223-a685-41f8-8b43-26a8af20df62',
  vehicleNumber: 'KA 09 HP 4850',
  vehicleType: 'Bike',
  owner: 'Vinay',
  renewalType: 'Emission',
  renewedDate: '2025-06-15',
  lastDate: '2026-06-15',
  daysLeft: 0,
  statusLabel: 'Due today',
}

const vehicleExample = {
  id: '06ee1223-a685-41f8-8b43-26a8af20df62',
  vehicleNumber: 'KA 09 HP 4850',
  vehicleType: 'Tipper',
  owner: 'Ecolox',
  wheels: 10,
  model: 'BharatBenz 2823',
  idValue: 1250000,
  status: 'Active',
  location: 'Mysuru Yard',
  driver: 'Ravi',
  nextRenewalType: 'Insurance',
  nextRenewalDate: '2026-07-01',
  insuranceRenewedDate: '2025-07-01',
  insuranceDate: '2026-07-01',
  fcRenewedDate: '2026-04-11',
  fcDate: '2027-04-11',
  roadTaxRenewedDate: '2028-06-01',
  roadTaxDate: '2029-06-01',
  emissionRenewedDate: '2025-10-08',
  emissionDate: '2026-10-08',
  permitRenewedDate: '2025-11-14',
  permitDate: '2030-11-14',
  createdAt: '2026-06-16T10:00:00.000Z',
  updatedAt: '2026-06-16T10:00:00.000Z',
}

const vehicleInputExample = {
  vehicleNumber: 'KA 09 HP 4850',
  vehicleType: 'Tipper',
  owner: 'Ecolox',
  wheels: 10,
  model: 'BharatBenz 2823',
  idValue: 1250000,
  status: 'Active',
  location: 'Mysuru Yard',
  driver: 'Ravi',
  insuranceRenewedDate: '2025-07-01',
  insuranceDate: '2026-07-01',
  fcRenewedDate: '2026-04-11',
  fcDate: '2027-04-11',
  roadTaxRenewedDate: '2028-06-01',
  roadTaxDate: '2029-06-01',
  emissionRenewedDate: '2025-10-08',
  emissionDate: '2026-10-08',
  permitRenewedDate: '2025-11-14',
  permitDate: '2030-11-14',
}

const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Vehicle Data API',
    version: '1.0.0',
    description: 'Vehicle Data application REST APIs for authentication, dashboard, profile, and vehicles.',
  },
  servers: [
    {
      url: `http://127.0.0.1:${env.port}/api`,
      description: 'Local development server',
    },
  ],
  tags: [
    { name: 'Authentication', description: 'Login, refresh token, logout, and current user APIs' },
    { name: 'Profile', description: 'Logged-in user profile APIs' },
    { name: 'Dashboard', description: 'Dashboard summary, upcoming renewals, and recently renewed APIs' },
    { name: 'Employees', description: 'Admin employee registration, listing, details, and update APIs' },
    { name: 'Vehicles', description: 'Vehicle listing, search, details, create, update, and delete APIs' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      AuthUser: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          username: { type: 'string' },
          name: { type: 'string' },
          email: { type: 'string', nullable: true },
          phone: { type: 'string', nullable: true },
          role: { type: 'string', enum: ['admin', 'user'] },
          status: { type: 'string', enum: ['active', 'inactive'] },
        },
        example: authUserExample,
      },
      Profile: {
        allOf: [
          { $ref: '#/components/schemas/AuthUser' },
          {
            type: 'object',
            properties: {
              createdAt: { type: 'string', format: 'date-time' },
              updatedAt: { type: 'string', format: 'date-time' },
            },
          },
        ],
        example: profileExample,
      },
      Employee: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          username: { type: 'string' },
          name: { type: 'string' },
          email: { type: 'string', nullable: true },
          phone: { type: 'string', nullable: true },
          role: { type: 'string', enum: ['user'] },
          status: { type: 'string', enum: ['active', 'inactive'] },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
        example: employeeExample,
      },
      EmployeeInput: {
        type: 'object',
        required: ['name', 'email', 'username'],
        properties: {
          name: { type: 'string', maxLength: 120 },
          email: { type: 'string', format: 'email', maxLength: 160 },
          username: { type: 'string', maxLength: 80 },
          password: {
            type: 'string',
            format: 'password',
            minLength: 6,
            description: 'Required for register. Optional for edit.',
          },
          phone: { type: 'string', maxLength: 40, nullable: true },
          status: { type: 'string', enum: ['active', 'inactive'] },
        },
        example: employeeInputExample,
      },
      DashboardSummary: {
        type: 'object',
        properties: {
          totalVehicles: { type: 'integer' },
          activeVehicles: { type: 'integer' },
          renewalsDueSoon: { type: 'integer' },
          inMaintenance: { type: 'integer' },
        },
        example: dashboardSummaryExample,
      },
      DashboardRenewal: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          vehicleId: { type: 'string', format: 'uuid' },
          vehicleNumber: { type: 'string' },
          vehicleType: { type: 'string' },
          owner: { type: 'string' },
          renewalType: { type: 'string' },
          renewedDate: { type: 'string', format: 'date' },
          lastDate: { type: 'string', format: 'date' },
          daysLeft: { type: 'integer' },
          statusLabel: { type: 'string' },
        },
        example: renewalExample,
      },
      Vehicle: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          vehicleNumber: { type: 'string' },
          vehicleType: { type: 'string' },
          owner: { type: 'string' },
          wheels: { type: 'integer' },
          model: { type: 'string', nullable: true },
          idValue: { type: 'number' },
          status: { type: 'string', enum: ['Active', 'Maintenance', 'Inactive'] },
          location: { type: 'string', nullable: true },
          driver: { type: 'string', nullable: true },
          nextRenewalType: { type: 'string', nullable: true },
          nextRenewalDate: { type: 'string', format: 'date', nullable: true },
          insuranceRenewedDate: { type: 'string', format: 'date', nullable: true },
          insuranceDate: { type: 'string', format: 'date', nullable: true },
          fcRenewedDate: { type: 'string', format: 'date', nullable: true },
          fcDate: { type: 'string', format: 'date', nullable: true },
          roadTaxRenewedDate: { type: 'string', format: 'date', nullable: true },
          roadTaxDate: { type: 'string', format: 'date', nullable: true },
          emissionRenewedDate: { type: 'string', format: 'date', nullable: true },
          emissionDate: { type: 'string', format: 'date', nullable: true },
          permitRenewedDate: { type: 'string', format: 'date', nullable: true },
          permitDate: { type: 'string', format: 'date', nullable: true },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
        example: vehicleExample,
      },
      VehicleInput: {
        type: 'object',
        required: ['vehicleNumber', 'vehicleType', 'owner', 'wheels'],
        properties: {
          vehicleNumber: { type: 'string', maxLength: 40 },
          vehicleType: { type: 'string', maxLength: 80 },
          owner: { type: 'string', maxLength: 120 },
          wheels: { type: 'integer', minimum: 2, maximum: 32 },
          model: { type: 'string', maxLength: 80, nullable: true },
          idValue: { type: 'number', minimum: 0 },
          status: { type: 'string', enum: ['Active', 'Maintenance', 'Inactive'], default: 'Active' },
          location: { type: 'string', maxLength: 120, nullable: true },
          driver: { type: 'string', maxLength: 120, nullable: true },
          insuranceRenewedDate: { type: 'string', format: 'date', nullable: true },
          insuranceDate: { type: 'string', format: 'date', nullable: true },
          fcRenewedDate: { type: 'string', format: 'date', nullable: true },
          fcDate: { type: 'string', format: 'date', nullable: true },
          roadTaxRenewedDate: { type: 'string', format: 'date', nullable: true },
          roadTaxDate: { type: 'string', format: 'date', nullable: true },
          emissionRenewedDate: { type: 'string', format: 'date', nullable: true },
          emissionDate: { type: 'string', format: 'date', nullable: true },
          permitRenewedDate: { type: 'string', format: 'date', nullable: true },
          permitDate: { type: 'string', format: 'date', nullable: true },
        },
        description: 'Send renewed date and last date pairs for each renewal. nextRenewalType and nextRenewalDate are calculated by the backend.',
        example: vehicleInputExample,
      },
      Pagination: {
        type: 'object',
        properties: {
          page: { type: 'integer' },
          limit: { type: 'integer' },
          total: { type: 'integer' },
          totalPages: { type: 'integer' },
        },
      },
      Error: {
        type: 'object',
        properties: {
          message: { type: 'string' },
          details: { nullable: true },
        },
      },
    },
  },
  paths: {
    '/auth/login': {
      post: {
        tags: ['Authentication'],
        summary: 'Login',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['username', 'password'],
                properties: {
                  username: { type: 'string' },
                  password: { type: 'string', format: 'password' },
                },
              },
              example: {
                username: 'crisant',
                password: 'M@njula1105',
              },
            },
          },
        },
        responses: {
          200: {
            description: 'Login successful',
            content: {
              'application/json': {
                example: {
                  message: 'Login successful',
                  accessToken: 'jwt_access_token',
                  refreshToken: 'jwt_refresh_token',
                  user: authUserExample,
                },
              },
            },
          },
          401: {
            description: 'Invalid credentials',
            content: {
              'application/json': {
                example: { message: 'Invalid username or password' },
              },
            },
          },
        },
      },
    },
    '/auth/refresh': {
      post: {
        tags: ['Authentication'],
        summary: 'Refresh access token',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['refreshToken'],
                properties: {
                  refreshToken: { type: 'string' },
                },
              },
              example: { refreshToken: 'jwt_refresh_token' },
            },
          },
        },
        responses: {
          200: {
            description: 'Token refreshed',
            content: {
              'application/json': {
                example: {
                  message: 'Token refreshed',
                  accessToken: 'new_jwt_access_token',
                },
              },
            },
          },
          401: {
            description: 'Invalid or expired refresh token',
            content: {
              'application/json': {
                example: { message: 'Invalid refresh token' },
              },
            },
          },
        },
      },
    },
    '/auth/logout': {
      post: {
        tags: ['Authentication'],
        summary: 'Logout',
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  refreshToken: { type: 'string' },
                },
              },
              example: { refreshToken: 'jwt_refresh_token' },
            },
          },
        },
        responses: {
          200: {
            description: 'Logged out',
            content: {
              'application/json': {
                example: { message: 'Logged out successfully' },
              },
            },
          },
        },
      },
    },
    '/auth/me': {
      get: {
        tags: ['Authentication'],
        summary: 'Get logged-in user',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'Current user',
            content: {
              'application/json': {
                example: { user: authUserExample },
              },
            },
          },
          401: {
            description: 'Missing or invalid access token',
            content: {
              'application/json': {
                example: { message: 'Authentication token is required' },
              },
            },
          },
        },
      },
    },
    '/dashboard': {
      get: {
        tags: ['Dashboard'],
        summary: 'Get dashboard summary',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'Dashboard summary',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    summary: { $ref: '#/components/schemas/DashboardSummary' },
                  },
                },
                example: { summary: dashboardSummaryExample },
              },
            },
          },
          401: {
            description: 'Missing or invalid access token',
            content: {
              'application/json': {
                example: { message: 'Authentication token is required' },
              },
            },
          },
        },
      },
    },
    '/dashboard/home': {
      get: {
        tags: ['Dashboard'],
        summary: 'Get dashboard home data',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'Dashboard home data',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    summary: { $ref: '#/components/schemas/DashboardSummary' },
                    upcomingRenewals: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/DashboardRenewal' },
                    },
                    recentlyRenewed: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/DashboardRenewal' },
                    },
                  },
                },
                example: {
                  summary: dashboardSummaryExample,
                  upcomingRenewals: [renewalExample],
                  recentlyRenewed: [
                    {
                      ...renewalExample,
                      id: '3539538f-9bde-4a72-9ffd-8ee81de327a6',
                      vehicleNumber: 'KA 04 MH 2984',
                      vehicleType: 'Bolero',
                      owner: 'Ecolox',
                      renewalType: 'Insurance',
                      renewedDate: '2026-06-09',
                      lastDate: '2027-06-09',
                      daysLeft: 358,
                      statusLabel: 'Upcoming',
                    },
                  ],
                },
              },
            },
          },
        },
      },
    },
    '/dashboard/upcoming-renewals': {
      get: {
        tags: ['Dashboard'],
        summary: 'Get upcoming renewals',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1, minimum: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 20, minimum: 1 },
          },
        ],
        responses: {
          200: {
            description: 'Paginated upcoming renewals',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/DashboardRenewal' },
                    },
                    pagination: { $ref: '#/components/schemas/Pagination' },
                  },
                },
                example: {
                  items: [renewalExample],
                  pagination: {
                    page: 1,
                    limit: 20,
                    total: 39,
                    totalPages: 2,
                  },
                },
              },
            },
          },
        },
      },
    },
    '/dashboard/recently-renewed': {
      get: {
        tags: ['Dashboard'],
        summary: 'Get recently renewed documents',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1, minimum: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 20, minimum: 1 },
          },
        ],
        responses: {
          200: {
            description: 'Paginated recently renewed documents',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/DashboardRenewal' },
                    },
                    pagination: { $ref: '#/components/schemas/Pagination' },
                  },
                },
                example: {
                  items: [
                    {
                      ...renewalExample,
                      id: '3539538f-9bde-4a72-9ffd-8ee81de327a6',
                      vehicleNumber: 'KA 04 MH 2984',
                      vehicleType: 'Bolero',
                      owner: 'Ecolox',
                      renewalType: 'Insurance',
                      renewedDate: '2026-06-09',
                      lastDate: '2027-06-09',
                      daysLeft: 358,
                      statusLabel: 'Upcoming',
                    },
                  ],
                  pagination: {
                    page: 1,
                    limit: 20,
                    total: 12,
                    totalPages: 1,
                  },
                },
              },
            },
          },
        },
      },
    },
    '/employees': {
      get: {
        tags: ['Employees'],
        summary: 'Get employees list',
        description: 'Admin-only employee list. Response returns role as user and never includes permissions.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'q',
            in: 'query',
            schema: { type: 'string', maxLength: 120 },
            description: 'Search name, email, username, or phone',
          },
          {
            name: 'status',
            in: 'query',
            schema: { type: 'string', enum: ['active', 'inactive'] },
          },
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1, minimum: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 20, minimum: 1, maximum: 100 },
          },
        ],
        responses: {
          200: {
            description: 'Paginated employees list',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    employees: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Employee' },
                    },
                    pagination: { $ref: '#/components/schemas/Pagination' },
                  },
                },
                example: {
                  employees: [employeeExample],
                  pagination: {
                    page: 1,
                    limit: 20,
                    total: 1,
                    totalPages: 1,
                  },
                },
              },
            },
          },
          403: {
            description: 'Only admin can manage employees',
            content: {
              'application/json': {
                example: { message: 'Only admin can manage employees' },
              },
            },
          },
        },
      },
      post: {
        tags: ['Employees'],
        summary: 'Register employee',
        description: 'Admin-only employee registration. Employee is stored as backend Employee role and returned as role user.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/EmployeeInput' },
              example: employeeInputExample,
            },
          },
        },
        responses: {
          201: {
            description: 'Employee registered',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                    employee: { $ref: '#/components/schemas/Employee' },
                  },
                },
                example: {
                  message: 'Employee registered successfully',
                  employee: employeeExample,
                },
              },
            },
          },
          409: {
            description: 'Username or email already exists',
            content: {
              'application/json': {
                example: { message: 'Username or email already exists' },
              },
            },
          },
          422: {
            description: 'Validation failed',
            content: {
              'application/json': {
                example: { message: 'Validation failed' },
              },
            },
          },
        },
      },
    },
    '/employees/{id}': {
      get: {
        tags: ['Employees'],
        summary: 'Get employee details',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: {
            description: 'Employee details',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    employee: { $ref: '#/components/schemas/Employee' },
                  },
                },
                example: { employee: employeeExample },
              },
            },
          },
          404: {
            description: 'Employee not found',
            content: {
              'application/json': {
                example: { message: 'Employee not found' },
              },
            },
          },
        },
      },
      put: {
        tags: ['Employees'],
        summary: 'Edit employee',
        description: 'Admin-only employee update. Password is optional.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/EmployeeInput' },
              example: {
                name: 'Employee One Updated',
                email: 'employee1@example.com',
                username: 'employee1',
                phone: '9876543210',
                status: 'active',
              },
            },
          },
        },
        responses: {
          200: {
            description: 'Employee updated',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                    employee: { $ref: '#/components/schemas/Employee' },
                  },
                },
                example: {
                  message: 'Employee updated successfully',
                  employee: {
                    ...employeeExample,
                    name: 'Employee One Updated',
                  },
                },
              },
            },
          },
          404: {
            description: 'Employee not found',
            content: {
              'application/json': {
                example: { message: 'Employee not found' },
              },
            },
          },
          409: {
            description: 'Username or email already exists',
            content: {
              'application/json': {
                example: { message: 'Username or email already exists' },
              },
            },
          },
          422: {
            description: 'Validation failed',
            content: {
              'application/json': {
                example: { message: 'Validation failed' },
              },
            },
          },
        },
      },
    },
    '/vehicles': {
      get: {
        tags: ['Vehicles'],
        summary: 'Get vehicle list',
        description: 'Returns paginated vehicle records. Use q for search across vehicle number, type, owner, driver, location, and model.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'q',
            in: 'query',
            schema: { type: 'string', maxLength: 120 },
            description: 'Search text',
          },
          {
            name: 'status',
            in: 'query',
            schema: { type: 'string', enum: ['Active', 'Maintenance', 'Inactive'] },
          },
          {
            name: 'type',
            in: 'query',
            schema: { type: 'string' },
            description: 'Vehicle type filter',
          },
          {
            name: 'owner',
            in: 'query',
            schema: { type: 'string' },
          },
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1, minimum: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 20, minimum: 1, maximum: 100 },
          },
        ],
        responses: {
          200: {
            description: 'Paginated vehicle list',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    vehicles: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Vehicle' },
                    },
                    pagination: { $ref: '#/components/schemas/Pagination' },
                  },
                },
                example: {
                  vehicles: [vehicleExample],
                  pagination: {
                    page: 1,
                    limit: 20,
                    total: 1,
                    totalPages: 1,
                  },
                },
              },
            },
          },
          401: {
            description: 'Missing or invalid access token',
            content: {
              'application/json': {
                example: { message: 'Authentication token is required' },
              },
            },
          },
          403: {
            description: 'Role does not have vehicle access',
            content: {
              'application/json': {
                example: { message: 'You do not have permission to perform this action' },
              },
            },
          },
        },
      },
      post: {
        tags: ['Vehicles'],
        summary: 'Add vehicle',
        description: 'Creates a vehicle and its renewal records from the flat renewed date and last date fields.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/VehicleInput' },
              example: vehicleInputExample,
            },
          },
        },
        responses: {
          201: {
            description: 'Vehicle added',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                    vehicle: { $ref: '#/components/schemas/Vehicle' },
                  },
                },
                example: {
                  message: 'Vehicle added successfully',
                  vehicle: vehicleExample,
                },
              },
            },
          },
          422: {
            description: 'Validation failed',
            content: {
              'application/json': {
                example: {
                  message: 'Validation failed',
                  details: [
                    {
                      field: 'insuranceRenewedDate',
                      message: 'Insurance last date is required when renewed date is provided',
                    },
                  ],
                },
              },
            },
          },
          409: {
            description: 'Vehicle number already exists',
            content: {
              'application/json': {
                example: { message: 'Vehicle number already exists' },
              },
            },
          },
          403: {
            description: 'Role cannot add vehicles',
            content: {
              'application/json': {
                example: { message: 'You do not have permission to perform this action' },
              },
            },
          },
        },
      },
    },
    '/vehicles/{id}': {
      get: {
        tags: ['Vehicles'],
        summary: 'Get vehicle details',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: {
            description: 'Vehicle details',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    vehicle: { $ref: '#/components/schemas/Vehicle' },
                  },
                },
                example: { vehicle: vehicleExample },
              },
            },
          },
          404: {
            description: 'Vehicle not found',
            content: {
              'application/json': {
                example: { message: 'Vehicle not found' },
              },
            },
          },
        },
      },
      put: {
        tags: ['Vehicles'],
        summary: 'Update vehicle',
        description: 'Updates vehicle fields and rebuilds renewal records from the submitted date pairs.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/VehicleInput' },
              example: vehicleInputExample,
            },
          },
        },
        responses: {
          200: {
            description: 'Vehicle updated',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                    vehicle: { $ref: '#/components/schemas/Vehicle' },
                  },
                },
                example: {
                  message: 'Vehicle updated successfully',
                  vehicle: vehicleExample,
                },
              },
            },
          },
          422: {
            description: 'Validation failed',
            content: {
              'application/json': {
                example: { message: 'Validation failed' },
              },
            },
          },
          409: {
            description: 'Vehicle number already exists',
            content: {
              'application/json': {
                example: { message: 'Vehicle number already exists' },
              },
            },
          },
          404: {
            description: 'Vehicle not found',
            content: {
              'application/json': {
                example: { message: 'Vehicle not found' },
              },
            },
          },
        },
      },
      delete: {
        tags: ['Vehicles'],
        summary: 'Delete vehicle',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: {
            description: 'Vehicle deleted',
            content: {
              'application/json': {
                example: { message: 'Vehicle deleted successfully' },
              },
            },
          },
          404: {
            description: 'Vehicle not found',
            content: {
              'application/json': {
                example: { message: 'Vehicle not found' },
              },
            },
          },
        },
      },
    },
    '/profile': {
      get: {
        tags: ['Profile'],
        summary: 'Get profile',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'Profile details',
            content: {
              'application/json': {
                example: { profile: profileExample },
              },
            },
          },
        },
      },
      put: {
        tags: ['Profile'],
        summary: 'Update profile',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', maxLength: 120 },
                  email: { type: 'string', format: 'email', maxLength: 160 },
                  phone: { type: 'string', maxLength: 40, nullable: true },
                },
              },
              example: {
                name: 'Crisant Admin',
                email: 'admin@example.com',
                phone: '9876543210',
              },
            },
          },
        },
        responses: {
          200: {
            description: 'Profile updated',
            content: {
              'application/json': {
                example: {
                  message: 'Profile updated successfully',
                  profile: {
                    ...profileExample,
                    name: 'Crisant Admin',
                    email: 'admin@example.com',
                    phone: '9876543210',
                  },
                },
              },
            },
          },
          409: {
            description: 'Email already exists',
            content: {
              'application/json': {
                example: { message: 'Email is already in use' },
              },
            },
          },
        },
      },
    },
    '/profile/password': {
      put: {
        tags: ['Profile'],
        summary: 'Change password',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['currentPassword', 'newPassword'],
                properties: {
                  currentPassword: { type: 'string', format: 'password' },
                  newPassword: { type: 'string', format: 'password', minLength: 8 },
                },
              },
              example: {
                currentPassword: 'M@njula1105',
                newPassword: 'NewStrongPassword@123',
              },
            },
          },
        },
        responses: {
          200: {
            description: 'Password changed',
            content: {
              'application/json': {
                example: { message: 'Password changed successfully' },
              },
            },
          },
          400: {
            description: 'Wrong current password',
            content: {
              'application/json': {
                example: { message: 'Current password is incorrect' },
              },
            },
          },
        },
      },
    },
  },
}

module.exports = swaggerSpec
