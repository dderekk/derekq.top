/*
 * Project cards rendered into <ul data-projects="CATEGORY"> on index.html.
 *
 * To add a project: put a cover image in assets/img/projects/ and add an object below.
 * Optional fields (subtitle, features, demoUrl, githubUrl, thumbnailPosition) can be
 * left out or set to null, and the matching part of the card is not shown.
 *
 * category:  "personal" | "earlier"
 * demoType:  "linkedin" | "youtube" | "local-video" | "external"
 * filter:    for "earlier" projects only; matches a filter button (ai, web, mobile, desktop)
 */
window.PROJECTS = [
    {
        id: "instaflow-ai",
        title: "InstaFlow AI",
        subtitle: "AI Video Generation & Automated Publishing",
        description: "An end-to-end automation pipeline that generates AI videos from text prompts, manages media storage and publishes approved content to Instagram. Built with n8n and a custom AWS Lambda API, it combines AI content generation with a human approval workflow through Slack.",
        category: "personal",
        technologies: ["AWS Lambda", "n8n", "ChatGPT API", "Veo 3", "Slack API", "Google Drive API", "Instagram API"],
        features: [
            "AI-powered prompt generation",
            "Text-to-video and image-to-video generation",
            "Automated video processing and storage",
            "Google Drive integration",
            "Slack notifications and approval workflow",
            "Automated Instagram publishing",
            "Custom AWS Lambda API"
        ],
        thumbnail: "instaflow-ai.webp",
        thumbnailWidth: 1404,
        thumbnailHeight: 721,
        thumbnailPosition: "30% 50%",
        thumbnailAlt: "Slack approval messages for AI-generated videos beside an Instagram profile page",
        demoType: "linkedin",
        demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7355144933097328640/",
        githubUrl: null,
        featured: true,
        displayOrder: 1
    },
    {
        id: "meeting-assistant",
        title: "Real-Time AI Meeting Assistant",
        subtitle: "Real-Time Speech Recognition & Translation",
        description: "A desktop application built to help non-native English speakers follow conversations in real time. It combines Whisper-based speech recognition, Chinese translation, confidence indicators and on-demand meeting summaries powered by a locally running Qwen3 model.",
        category: "personal",
        technologies: ["Python", "Whisper", "Qwen3", "GoogleTranslator", "Local LLM", "Speech Recognition"],
        features: [
            "Real-time speech transcription",
            "Automatic English-to-Chinese translation",
            "AI-powered meeting summaries",
            "Colour-coded confidence indicators",
            "Transcript management",
            "Local LLM inference"
        ],
        thumbnail: "meeting-assistant.webp",
        thumbnailWidth: 1280,
        thumbnailHeight: 720,
        thumbnailAlt: "Video call with a live transcription and translation window, labelled Version 1",
        demoType: "linkedin",
        demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7329756831491284992/",
        githubUrl: null,
        featured: true,
        displayOrder: 2
    },
    {
        id: "echo-voice",
        title: "Echo Voice",
        subtitle: "AI Multilingual Voice-over & Voice Cloning",
        description: "An experimental AI dubbing pipeline that transcribes speech, translates dialogue and generates multilingual voice-overs. Developed through three iterations, progressing from open-source text-to-speech models to locally running CosyVoice2 for speaker-aware voice synthesis.",
        category: "personal",
        technologies: ["Whisper", "CosyVoice2", "OpenAI TTS", "Voice Cloning", "Machine Translation", "Local AI"],
        features: [
            "Automatic speech transcription",
            "Multilingual translation",
            "AI-generated voice-overs",
            "Voice cloning from short audio samples",
            "Local voice synthesis",
            "Speaker-aware audio generation"
        ],
        thumbnail: "echo-voice.webp",
        thumbnailWidth: 1280,
        thumbnailHeight: 720,
        thumbnailAlt: "Speaker on a plain background next to the word HELLO, from the voice-over demo",
        demoType: "linkedin",
        demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7372871732006748160/",
        githubUrl: null,
        featured: true,
        displayOrder: 3
    },
    {
        id: "news-aggregator",
        title: "AI-Powered News Aggregator",
        subtitle: "Automated News Collection & Summarisation",
        description: "An automated news aggregation workflow that collects information from GitHub, technology publications and international news sources. It uses Firecrawl for content extraction and a locally hosted Qwen3-8B model through Ollama to deliver personalised summaries via Slack and HTML digests.",
        category: "personal",
        technologies: ["n8n", "Ollama", "Qwen3-8B", "Firecrawl", "Slack API", "Web Scraping"],
        features: [
            "Multi-source news aggregation",
            "Automated web scraping",
            "Local LLM summarisation",
            "Message-triggered workflows",
            "HTML news digest generation",
            "Slack integration"
        ],
        thumbnail: "news-aggregator.webp",
        thumbnailWidth: 1364,
        thumbnailHeight: 721,
        thumbnailAlt: "n8n workflow connecting RSS, Firecrawl, an AI agent and Slack nodes",
        demoType: "linkedin",
        demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7339957345893945344/",
        githubUrl: null,
        featured: true,
        displayOrder: 4
    }
];
