# Lab 1: the site

## Content checklist (chapter 2.4)

1.  The home section has exactly two sentences.
2.  Each project has What, Why and Result, and a link or a line starting "No link because".
3. The about story is one specific moment, not a list of traits.
4. The ask names one action and one way to reach you.
5. `grep -inE "todo|lorem|project 1|project 2|passionate|welcome to" content/site.md` prints nothing.
6. You can point at the line that proves each of the five above.

## Article outline (chapter 3.10)

- Title: a problem you had
- Problem: what you expected, what happened
- What I tried: two or three attempts, including failures, with the command or output
- What worked and why
- What I would do differently 
## Three questions

1. Does it carry information?
My portfolio shows my projects, skills and web development experience.

2. Who is it for and why?
It is for recruiters who want to understand my development skills and projects.

3. Does it come from my own content?
Yes, my portfolio includes my own projects, project descriptions and career goals.
## About page reflection (chapter 3.5)

I shortened my About story to focus on one real project instead of general statements about learning web development. I included the problem my uncle faced at his food court, the calculator website I built, and the fact that it is still being used. This makes my story more specific and shows practical experience.
### 03.07 — Build the blog index and article page

The blog index and generateStaticParams() must use the same filtered listPosts() result. Otherwise, a draft could be hidden from the blog list but still have an accessible page, or a listed post might not have a generated page. Using the same filter keeps both consistent.

## 03.11 — Write your second article

On day one, I would tell myself to check the exact error message first and understand which command or configuration is causing the problem before changing anything.
The code styling fix made commands and project names easier to notice on the phone. It improved the first impression by making important technical details stand out.
## 03.10 � Write your first article

I wrote about fixing a Playwright Chromium installation error caused by low disk space on the C: drive.

I cut repeated explanations about the installation problem and environment variables because they did not add new information.

The hardest part was explaining why changing both the temporary folder and Playwright browser location solved the problem.

