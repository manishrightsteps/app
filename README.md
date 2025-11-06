# RightSteps Web App Frontend

## Branch Strategy

- **main** - Production branch (protected)
- **dev** - Development branch where all developers work
- **staging** - Pre-production/QA branch for testing before production

## Setup Process

### Prerequisites
- Node.js (version specified in package.json)
- npm or yarn
- Git

### Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/RightSteps/rightsteps-web-app-frontend.git
   cd rightsteps-web-app-frontend
   ```

2. **Switch to development branch**
   ```bash
   git checkout dev
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Environment setup**
   - Copy `env.example` to `.env.local`
   - Configure environment variables as needed

5. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

6. **Open application**
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

## Development Workflow

### Sprint-based Development
- All feature development happens on the `dev` branch
- Create feature branches from `dev` for individual tasks
- Submit pull requests to merge back into `dev`

### Branch Flow
1. **Feature Development**: `dev` → `feature/task-name` → `dev`
2. **QA Testing**: `dev` → `staging` (for pre-production testing)
3. **Production**: `staging` → `main` (after QA approval)

### Sprint Process
1. Start sprint by pulling latest `dev` branch
2. Create feature branches from `dev`
3. Develop and test features locally
4. Submit PR to `dev` branch
5. After sprint completion, merge `dev` to `staging` for QA
6. Once QA approved, merge `staging` to `main` for production

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run linting
- `npm test` - Run tests

## Contributing
1. Always work from the `dev` branch
2. Create descriptive branch names (e.g., `feature/user-authentication`)
3. Write clear commit messages
4. Test your changes locally before submitting PR
5. Ensure all tests pass and linting is clean
