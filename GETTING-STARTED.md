# Getting Started - MFE POC

> **New to this project?** This is your 5-minute quick start guide.

## 🎯 What is This?

This is a **Micro-Frontend POC** demonstrating how multiple teams can build independent web applications that work together seamlessly.

**Think of it like**: Building with Lego blocks - each team builds their own blocks (MFEs), and they all snap together in the shell.

## ⚡ Quick Start (3 Commands)

```bash
# 1. Install the workspace tool
npm install

# 2. Setup everything (clean + install all dependencies)
npm run install:all

# 3. Start everything
npm start
```

**That's it!** Open http://localhost:4200 and you'll see the working POC.

## 🏗️ What Just Happened?

You started **5 services**:

1. **Manifest Service** (port 3000) - Directory of all MFEs
2. **Shell Application** (port 4200) - Main app that loads MFEs
3. **Task Management** (port 4201) - MFE for tasks
4. **Workflow Builder** (port 4202) - MFE for workflows
5. **Analytics Dashboard** (port 4203) - MFE for analytics

## 🎮 Try It Out

1. Open http://localhost:4200
2. Click **Tasks** in the navigation - you'll see the Task MFE load
3. Click **Workflows** - you'll see the Workflow MFE load
4. Click **Analytics** - you'll see the Analytics MFE load

**Notice**: The page doesn't refresh! MFEs load dynamically.

## 📂 Project Layout

```
mfe-mf-eco-system/
├── mfe-shell/              ← Main shell app (you're here when you open localhost:4200)
├── manifest-service/       ← Registry service (tells shell where MFEs are)
├── mfe-task-management/    ← Task MFE (independent app)
├── mfe-workflow/           ← Workflow MFE (independent app)
└── mfe-analytics/          ← Analytics MFE (independent app)
```

Each folder is a **separate repository** in real-world scenarios.

## 🛠️ Common Tasks

### Start Everything
```bash
npm start
```

### Stop Everything
Press `Ctrl+C` in the terminal

### Clean & Reinstall
```bash
npm run clean
npm run install:all
npm start
```

### Start Just One Service
```bash
npm run start:shell       # Just the shell
npm run start:task        # Just task MFE
npm run start:workflow    # Just workflow MFE
npm run start:analytics   # Just analytics MFE
```

### View Logs Separately
```bash
./scripts/start-all.sh    # Logs go to logs/ folder
tail -f logs/shell.log    # Watch shell logs
tail -f logs/task.log     # Watch task MFE logs
```

## 🔧 Working on a Specific MFE

**Scenario**: You're a developer on the Task Management team.

```bash
# Terminal 1: Start manifest service (needed by all MFEs)
npm run start:manifest

# Terminal 2: Start shell (to see your MFE integrated)
npm run start:shell

# Terminal 3: Work on your MFE
cd mfe-task-management
npm start

# Now edit files in mfe-task-management/src/
# Changes will hot-reload automatically
```

## 📖 Key Concepts

### What is Native Federation?
It's the technology that lets the shell load MFEs dynamically at runtime.

**Without it**: You'd need to rebuild and redeploy everything together.
**With it**: Each MFE can deploy independently.

### What is the Shell?
The container app that hosts all MFEs. It provides:
- Navigation
- Layout
- MFE loading logic

### What is the Manifest Service?
A simple API that tells the shell where to find each MFE.

**Example**: "Task MFE is at http://localhost:4201"

## 🎓 Learning Path

1. **Day 1**: Run the POC, click around, understand the basics
2. **Day 2**: Make a small change in one MFE (change a color, text, etc.)
3. **Day 3**: Read the code in `mfe-shell/src/app/services/mfe-loader.service.ts`
4. **Day 4**: Read `manifest-service/src/index.ts`
5. **Day 5**: Understand how MFEs expose their routes

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill processes
lsof -ti:3000 | xargs kill -9  # Manifest
lsof -ti:4200 | xargs kill -9  # Shell
lsof -ti:4201 | xargs kill -9  # Task
lsof -ti:4202 | xargs kill -9  # Workflow
lsof -ti:4203 | xargs kill -9  # Analytics
```

### MFE Not Loading
1. Check all services are running (see 5 processes in terminal)
2. Open browser console (F12) to see errors
3. Verify manifest service: http://localhost:3000/api/manifest/develop
4. Verify MFE directly: http://localhost:4201 (should load)

### npm install Fails
```bash
npm run clean
npm cache clean --force
npm run install:all
```

### Everything is Broken
```bash
# Nuclear option: start completely fresh
npm run clean
rm -rf node_modules package-lock.json
npm install
npm run install:all
npm start
```

## 📚 Next Steps

Once you're comfortable:

1. **Read** the [README.md](./README.md) for full details
2. **Check** [SCRIPTS-REFERENCE.md](./SCRIPTS-REFERENCE.md) for all commands
3. **Review** [POC-PLAN.md](./POC-PLAN.md) for architecture details
4. **Explore** individual README files in each project folder

## 💡 Pro Tips

1. Keep manifest service running all the time (needed by everything)
2. Use `npm start` for quick iteration
3. Use `./scripts/start-all.sh` when you need to debug logs
4. Each MFE is independent - you can `npm start` just the one you're working on
5. The shell will still load other MFEs as long as they're running

## 🆘 Getting Help

1. **Browser Console** (F12) - Shows JavaScript errors
2. **Network Tab** - Shows if MFE files are loading
3. **Manifest API** - http://localhost:3000/api/manifest/develop
4. **Individual READMEs** - Each project has detailed docs
5. **CLAUDE.md** - Original comprehensive guide

## ✅ Success Checklist

After setup, you should be able to:

- [ ] Run `npm start` without errors
- [ ] Open http://localhost:4200 and see the shell
- [ ] Click "Tasks" and see task list with 5 tasks
- [ ] Click "Workflows" and see workflow canvas
- [ ] Click "Analytics" and see charts and metrics
- [ ] See "3 MFEs" with green dot in header
- [ ] Open http://localhost:4201 and see task MFE standalone

If all checked, **you're ready to go!** 🎉

## 🚀 Your First Contribution

Try this simple exercise:

1. Open `mfe-task-management/src/app/task/task.component.ts`
2. Find line with `'Task Management'` header
3. Change it to `'My Task Manager'`
4. Save the file
5. See it auto-reload in browser (http://localhost:4200/tasks)

**You just made your first change!** 🎊

---

**Time to complete this guide**: ~5 minutes
**Time to productive**: ~1 day
**Questions?** Check the other docs or ask your team!
