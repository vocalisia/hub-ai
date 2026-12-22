# Artificial Intelligence Architecture: Layers & Best Practices | AI-Due

> What artificial intelligence architecture is, its six layers, how to choose between RAG, workflows and agents, and ten best practices before going live.

Source: https://ai-due.com/en/blog/architecture-ia-fondamentaux

---

> **Short answer:** Artificial intelligence architecture is the way data, models, applications, infrastructure and controls are organised so that an AI model works reliably in real use. A practical design has six layers: data, model, orchestration, application, infrastructure, and governance with monitoring. Start with the simplest pattern that solves the problem, test it on real cases, and add retrieval, agents or fine-tuning only when a test shows you need them.

The model is only one part of the system. Google Cloud's MLOps guide says that [only a small fraction of a real-world machine learning system is the ML code](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning). The rest is data collection, checks, configuration, serving and monitoring. That surrounding work is what AI architecture is about.

This guide explains the layers, the main patterns, how to choose between them, and the best practices to apply before you go live.

## What is artificial intelligence architecture?

Artificial intelligence architecture is the blueprint of an AI system. It says where data comes from, which model is used, how a request moves through the system, who can access what, and what happens when something fails.

The term is used for four different things. Knowing which one you need saves time.

| Term | What it describes | Typical question |
|---|---|---|
| AI system architecture | The full system around the model | How do the parts work together? |
| AI model architecture | The internal structure of the model | Is it a transformer, a tree model or something else? |
| AI application architecture | One product that uses AI | How does our assistant answer a customer? |
| AI platform architecture | Shared tools for several AI products | What should every team reuse? |

Most companies use an existing model. Their work is on the system, the application and the platform, not on the inside of the model.

## The six layers of an AI architecture

| Layer | What it does | Main components |
|---|---|---|
| Data | Collects, cleans and stores information | Pipelines, database, vector index, access rules |
| Model | Turns an input into a prediction or a text | Hosted model, open model, custom model |
| Orchestration | Decides the steps and the tools to call | Prompts, workflow code, retrieval, agent loop |
| Application | Connects the result to people and tools | API, interface, CRM or ERP connection |
| Infrastructure | Runs everything | Compute, network, queues, cache |
| Governance and monitoring | Controls and measures the system | Logs, evaluation, permissions, human review |

### 1. Data layer

Start here. List each source, its owner, how often it changes and who may read it. Then decide how it is cleaned and stored. A normal database is enough for structured facts such as orders or stock. A vector index helps when users search by meaning in long documents.

Keep the access rules of the source. If an employee cannot open a file, the AI system must not quote it to them.

### 2. Model layer

You have three main options: call a hosted model through an API, run an open model yourself, or train your own. A hosted model is usually the fastest way to test an idea. Running your own model gives more control over data and versions, but your team must operate it.

Whatever you choose, put the model behind an internal interface. You can then replace it without rewriting the application.

### 3. Orchestration layer

This layer builds the prompt, fetches documents, calls tools and checks the answer. It is where most of the business logic of a generative AI product lives. Keep it in versioned code, not in a prompt pasted into a settings page.

### 4. Application layer

This is what people see: a chat window, a button in the CRM, an automatic draft. Show the sources of an answer, let the user correct it, and offer a way to reach a person.

### 5. Infrastructure layer

Plan for load, delay and failure. [Microsoft's design principles for AI workloads](https://learn.microsoft.com/en-us/azure/well-architected/ai/design-principles) recommend avoiding single points of failure and aligning the reliability of the model endpoint with that of the data store. If one is down, the other is of little use. Our guide to [cloud and hybrid AI architecture](https://ai-due.com/en/blog/architecture-ia-cloud-hybrid) compares the hosting options.

### 6. Governance and monitoring layer

Record the request, the model version, the documents used, the answer and the action taken. Keep these logs under the same privacy rules as the source data. Without them, you cannot explain an error or prove that a change helped.

## How a request moves through the system

Here is a simple example: a customer asks a support assistant about a return.

```
1. Request      -> the user is identified, personal data is filtered
2. Retrieval    -> the return policy and the order are fetched
3. Model        -> a draft answer is written from these documents
4. Checks       -> format, sources and forbidden actions are verified
5. Decision     -> send the answer, or pass it to a person
6. Log          -> everything is recorded for review
```

Draw this path for your own case before you choose any tool. Each arrow is a place where the system can fail, so each arrow needs a check and a fallback.

## AI architecture patterns: which one to choose

| Pattern | Best for | Avoid when |
|---|---|---|
| Single model call | Drafting, summarising, sorting | The answer depends on private or recent facts |
| RAG (retrieval) | Answers based on your documents | The documents are outdated or contradictory |
| Fixed workflow | Known steps in a known order | Every case follows a different path |
| Single agent with tools | Open tasks with several possible paths | A mistake is costly or cannot be undone |
| Multi-agent system | Separate skills that must work together | One agent already does the job |
| Batch pipeline | Scoring or forecasts on large volumes | Users need an answer in seconds |
| Event-driven | Reacting to a payment, an alert, a sensor | Events are rare and a daily job is enough |

### RAG architecture

Retrieval-augmented generation combines a language model with an external source of information. The [original RAG paper](https://arxiv.org/abs/2005.11401) presented it as a way to work around a known limit: a model stores facts in its parameters, but it is hard to update them or to show where an answer comes from.

In practice, answer quality depends first on the documents you retrieve. Test the search step alone before you test the final answer. Read more in our [RAG architecture guide](https://ai-due.com/en/blog/architecture-rag-retrieval).

### Workflow or agent?

Anthropic makes a [useful distinction](https://www.anthropic.com/research/building-effective-agents). In a workflow, models and tools follow predefined code paths. In an agent, the model decides its own steps and which tools to use.

Choose a workflow when you can write the steps down. Choose an agent when you cannot, and only if you can limit what it is allowed to do. See how [autonomous agents are structured](https://ai-due.com/en/blog/architecture-agents-autonomes) and how to [orchestrate several agents](https://ai-due.com/en/blog/multi-agent-framework-orchestration).

### Where model architecture fits in

Most large language models use the transformer, a design introduced in 2017 in the paper [Attention Is All You Need](https://arxiv.org/abs/1706.03762). It replaced recurrent and convolutional networks with attention mechanisms. For tables of numbers, such as a sales forecast, simpler models are often easier to run and to explain. Compare both on your own data.

## AI architecture best practices

1. **Write the goal and the limit first.** One sentence for what the system does, one for what it must never do.
2. **Start with the simplest pattern.** Add a component only when a test shows it fixes a real problem.
3. **Build the test set before the product.** Fifty real past cases with the right answer are a good start.
4. **Separate the parts.** Data, model, orchestration and interface should each be replaceable on their own.
5. **Give the least access possible.** Read-only first. Add write access one action at a time.
6. **Treat model output as untrusted.** Check it before it reaches a database, a web page or a customer.
7. **Plan the fallback.** Decide what the user sees when the model is slow, wrong or unavailable.
8. **Version everything.** Code, prompts, data and model. Otherwise you cannot reproduce an error.
9. **Watch quality, not only uptime.** A system can be online and give bad answers all day.
10. **Name an owner.** Someone must have the right to stop the system.

These points are in line with the areas covered by the large cloud frameworks: operations, security, reliability, cost and performance. You can go deeper with [Google Cloud's AI and ML perspective](https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml) or the [AWS Generative AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html).

## MLOps: keeping the system reliable over time

A model can lose accuracy even when the code has not changed, because the data it receives changes. MLOps is the practice of automating and monitoring each step, from data checks to release.

Google Cloud describes three levels:

| Level | How it works | Suits |
|---|---|---|
| 0 | Training and release are done by hand | Models that rarely change |
| 1 | The training pipeline is automated | Data that changes often |
| 2 | The pipeline itself is tested and released automatically | Teams that run many models |

Do not aim for level 2 on day one. If your model changes twice a year, a clear manual checklist can be enough. Our article on [MLOps pipelines](https://ai-due.com/en/blog/architecture-mlops-pipeline) covers the steps, and this one explains how to [run an LLM in production](https://ai-due.com/en/blog/architecture-llm-production).

The well-known paper [Hidden Technical Debt in Machine Learning Systems](https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html) warned in 2015 that quick wins in machine learning often bring large maintenance costs later. Data dependencies, hidden feedback loops and configuration problems are among the causes it lists.

## Security and compliance by design

**Security.** The [OWASP list of risks for LLM applications](https://genai.owasp.org/llm-top-10/), 2025 edition, starts with prompt injection and sensitive information disclosure. It also includes excessive agency, which means giving a system more freedom or access than it needs. All three are easier to limit in the design than after launch. See our guide to [AI architecture security](https://ai-due.com/en/blog/architecture-ia-securite).

**Risk management.** The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) is a voluntary set of guidelines. Version 1.0 dates from 2023. A draft of version 2.0 was released on 9 December 2026 and is open for comments until 8 February 2027.

**European rules.** The [EU AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) has applied since 2 August 2026, with exceptions. The rules for high-risk uses in sensitive areas such as employment or education start on 2 December 2027. For high-risk AI built into regulated products, the date is 2 August 2028. If your project may be high-risk, plan logging, data quality and human oversight from the start, and ask a lawyer to confirm your category.

## How to design an AI architecture in 7 steps

1. **Describe one task.** Who asks, what they need, how often, and what a good answer looks like.
2. **List the data.** Source, owner, freshness, access rights, personal data or not.
3. **Collect test cases.** Take real past examples, including the difficult ones.
4. **Choose the simplest pattern** in the table above and build a small version.
5. **Measure.** Correct answers, response time, cost per request and share of cases passed to a person.
6. **Add controls.** Permissions, checks, logs, fallback and a stop button.
7. **Release to a small group,** compare with the old way of working, then decide.

If you are buying rather than building, our guide to [choosing an AI agent platform](https://ai-due.com/en/blog/plateforme-agent-ia-criteres-selection) will help you compare suppliers. [Trustly-AI](https://trustly-ai.com) covers trust and transparency, and [Agents-IA.pro](https://agents-ia.pro) covers AI agents for business.

## Common mistakes

- **Choosing the tools first.** The task and the data should decide the tools.
- **Using an agent for a fixed process.** A workflow is easier to test and to explain.
- **Forgetting access rights in the search index.** Private documents can then appear in answers.
- **Testing only on easy questions.** The hard cases are the ones that reach customers.
- **Having no baseline.** If you never measured the old process, you cannot prove a gain.

## FAQ

### What are the main components of an AI architecture?

Data pipelines and storage, one or more models, an orchestration layer that manages prompts and tools, an application or API, the infrastructure that runs it, and governance with monitoring. Small projects can combine several of these in one service.

### What are the layers of AI architecture?

This guide uses six: data, model, orchestration, application, infrastructure, and governance with monitoring. Other guides count three, four or five layers because they group them differently. The number matters less than having someone responsible for each part.

### What is the difference between AI architecture and AI infrastructure?

Infrastructure is the compute, storage and network that run the system. Architecture is the whole plan: it includes the infrastructure, but also the data, the model, the application, the rules and the way they connect.

### What is an AI reference architecture?

It is a ready-made design for a common case, such as a chatbot over company documents. The [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-get-started) and other cloud providers publish them. Use one as a starting point, then remove what you do not need.

### Do I need to train my own model?

Usually not to start. Test a hosted model first, with your own documents if needed. Consider training or fine-tuning when your test set shows a gap that better instructions and better retrieval do not close.

### How do you design an AI application without building the foundation model?

Put an existing model behind your own interface, then work on what surrounds it: data, retrieval, tools, checks and logs. This keeps the choice of model open and puts your effort where the product is different.

### How often should an AI architecture be reviewed?

Review it when the model, the data or the use changes, and at least on a fixed date you choose. Run the same test set each time, so that you compare results and not impressions.

## Sources and method

Sources were read on 22 December 2026: Google Cloud Architecture Center, Microsoft Azure Well-Architected Framework, AWS Well-Architected Generative AI Lens, Anthropic, OWASP, NIST, the European Commission, and three research papers. The six-layer model, the pattern table and the steps are our own summary, not an official standard. The regulatory section is general information, not legal advice.

<!-- geo-md-snapshot -->
