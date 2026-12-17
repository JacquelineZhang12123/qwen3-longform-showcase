(() => {
  "use strict";

  const data = window.LONGFORM_STATIC_DATA;
  const $ = (selector) => document.querySelector(selector);
  const XHTML_NS = "http://www.w3.org/1999/xhtml";

  if (!data) {
    document.body.textContent = "静态数据未载入。";
    return;
  }

  const elements = {
    overview: $("#overview"),
    sampleCount: $("#sampleCount"),
    sampleList: $("#sampleList"),
    storyCategory: $("#storyCategory"),
    storyTitle: $("#storyTitle"),
    storySubtitle: $("#storySubtitle"),
    storyMeta: $("#storyMeta"),
    storySummary: $("#storySummary"),
    versionSwitch: $("#versionSwitch"),
    activeVersionLabel: $("#activeVersionLabel"),
    sampleAudio: $("#sampleAudio"),
    downloadLink: $("#downloadLink"),
    versionNote: $("#versionNote"),
    sampleStats: $("#sampleStats"),
    transcript: $("#transcript"),
    transcriptMeta: $("#transcriptMeta"),
    timeline: $("#timeline"),
    timelineMeta: $("#timelineMeta"),
    voiceGrid: $("#voiceGrid"),
    specGrid: $("#specGrid"),
    pipelineVersion: $("#pipelineVersion"),
    pipelineList: $("#pipelineList"),
    systemGrid: $("#systemGrid"),
    tabs: [...document.querySelectorAll("[role='tab']")],
    panels: [...document.querySelectorAll("[role='tabpanel']")],
  };

  const state = {
    sampleId: data.samples[0]?.id || null,
    versionId: null,
    timelineRows: [],
  };

  function node(tag, className, text) {
    const element = document.documentElement.namespaceURI === XHTML_NS
      ? document.createElementNS(XHTML_NS, tag)
      : document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = String(text);
    return element;
  }

  function formatDuration(seconds) {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    const minutes = Math.floor(total / 60);
    const remainder = total % 60;
    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function formatTotalDuration(seconds) {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    const minutes = Math.floor(total / 60);
    const remainder = total % 60;
    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function formatDecimal(value, digits = 1) {
    const number = Number(value);
    return Number.isFinite(number) ? number.toFixed(digits) : "--";
  }

  function currentSample() {
    return data.samples.find((sample) => sample.id === state.sampleId) || data.samples[0];
  }

  function currentVersion(sample) {
    return sample.versions.find((version) => version.id === state.versionId) || sample.versions[0];
  }

  function renderOverview() {
    const items = [
      ["样片", data.overview.sample_count, "篇"],
      ["音色", data.overview.voice_count, "种"],
      ["总时长", formatTotalDuration(data.overview.total_duration_seconds), ""],
    ];
    elements.overview.replaceChildren(
      ...items.map(([label, value, unit]) => {
        const wrapper = node("div", "overview-item");
        wrapper.append(node("dt", "", label));
        const dd = node("dd", "", value);
        if (unit) dd.append(node("small", "", unit));
        wrapper.append(dd);
        return wrapper;
      })
    );
  }

  function renderSampleList() {
    elements.sampleCount.textContent = `${data.samples.length} 个作品`;
    elements.sampleList.replaceChildren(
      ...data.samples.map((sample, index) => {
        const button = node("button", "sample-item");
        button.type = "button";
        button.dataset.sampleId = sample.id;
        button.setAttribute("aria-pressed", sample.id === state.sampleId ? "true" : "false");

        const number = node("span", "sample-number", String(index + 1).padStart(2, "0"));
        const copy = node("span", "sample-item-copy");
        copy.append(node("span", "sample-item-title", sample.title));
        copy.append(node("span", "sample-item-subtitle", sample.subtitle));
        const meta = node("span", "sample-item-meta");
        meta.append(node("span", "", formatDuration(sample.duration_seconds)));
        meta.append(node("span", "", sample.voice.role));
        if (sample.versions.length > 1) {
          meta.append(node("span", "has-done", "RAW / DONE"));
        }
        copy.append(meta);
        button.append(number, copy);
        button.addEventListener("click", () => selectSample(sample.id, true));
        return button;
      })
    );
  }

  function renderStoryHeader(sample) {
    elements.storyCategory.textContent = sample.category;
    elements.storyTitle.textContent = sample.title;
    elements.storySubtitle.textContent = sample.subtitle;
    elements.storySummary.textContent = sample.summary;
    elements.storyMeta.replaceChildren(
      node("span", "meta-chip primary", sample.voice.name),
      node("span", "meta-chip", formatDuration(sample.duration_seconds)),
      node("span", "meta-chip", `${formatDecimal(sample.options.target_wpm, 0)} wpm`),
      node("span", "meta-chip", sample.created_at)
    );
  }

  function renderVersionSwitch(sample) {
    elements.versionSwitch.replaceChildren(
      ...sample.versions.map((version) => {
        const button = node("button", "version-button");
        button.type = "button";
        button.dataset.versionId = version.id;
        button.setAttribute("aria-pressed", version.id === state.versionId ? "true" : "false");
        button.append(node("small", "", version.short_label), node("span", "", version.label));
        button.addEventListener("click", () => selectVersion(version.id, false));
        return button;
      })
    );
    if (!sample.versions.some((version) => version.id === "done")) {
      elements.versionSwitch.hidden = true;
    } else {
      elements.versionSwitch.hidden = false;
    }
  }

  function selectVersion(versionId) {
    const sample = currentSample();
    const version = sample.versions.find((item) => item.id === versionId) || sample.versions[0];
    state.versionId = version.id;

    elements.sampleAudio.pause();
    elements.sampleAudio.src = version.audio;
    elements.sampleAudio.load();
    elements.downloadLink.href = version.audio;
    elements.downloadLink.download = version.filename;
    elements.downloadLink.textContent = `下载 ${version.short_label} MP3`;
    elements.versionNote.textContent = version.note;
    elements.activeVersionLabel.textContent = `${version.short_label} · ${version.label}`;

    elements.versionSwitch.querySelectorAll(".version-button").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        button.dataset.versionId === version.id ? "true" : "false"
      );
    });
    renderStats(sample, version);
    clearActiveTimeline();
  }

  function renderStats(sample, version) {
    const isDone = version.id === "done";
    const loudness = isDone && sample.loudness.integrated_lufs !== undefined
      ? `${formatDecimal(sample.loudness.integrated_lufs, 1)} LUFS`
      : null;
    const stats = [
      ["时长", formatDuration(sample.duration_seconds), ""],
      ["参考词速", formatDecimal(sample.options.target_wpm, 0), "wpm"],
      ["句间间隔", formatDecimal(sample.options.continuation_gap, 2), "s"],
      ["文稿", String(sample.character_count), "字符"],
    ];
    if (loudness) {
      stats.push(["响度", loudness, ""]);
      stats.push([
        "真峰值",
        `${formatDecimal(sample.loudness.true_peak_dbtp, 2)} dBTP`,
        "",
      ]);
    } else {
      stats.push(["版本", sample.versions.length > 1 ? "2 版" : "RAW", ""]);
      stats.push(["段落间隔", formatDecimal(sample.options.paragraph_gap, 1), "s"]);
    }

    elements.sampleStats.replaceChildren(
      ...stats.map(([label, value, unit]) => {
        const item = node("div", "stat-item");
        item.append(node("dt", "", label));
        const dd = node("dd", "", value);
        if (unit && !value.includes(unit)) dd.append(node("small", "", unit));
        item.append(dd);
        return item;
      })
    );
  }

  function renderTranscript(sample) {
    elements.transcriptMeta.textContent = `${sample.character_count} 字符`;
    if (!sample.transcript.length) {
      elements.transcript.replaceChildren(node("p", "empty-state", "暂无文稿。"));
      return;
    }
    const fragment = document.createDocumentFragment();
    sample.transcript.forEach((entry) => {
      const tag = entry.type === "heading" ? "h4" : "p";
      const className = entry.type === "heading" ? "transcript-heading" : "transcript-paragraph";
      fragment.append(node(tag, className, entry.text));
    });
    elements.transcript.replaceChildren(fragment);
  }

  function renderTimeline(sample) {
    const rows = sample.timeline || [];
    state.timelineRows = [];
    elements.timelineMeta.textContent = rows.length ? `${rows.length} 段` : "无分段";
    if (!rows.length) {
      elements.timeline.replaceChildren(
        node("p", "empty-state", "该样片未导出逐句时间线，可直接播放上方完整音频。")
      );
      return;
    }

    const fragment = document.createDocumentFragment();
    rows.forEach((row, index) => {
      const button = node("button", "timeline-item");
      button.type = "button";
      button.dataset.start = String(row.start);
      button.dataset.end = String(row.end);
      button.setAttribute("aria-label", `从 ${formatDuration(row.start)} 播放：${row.text}`);
      button.append(node("span", "timeline-time", formatDuration(row.start)));
      button.append(node("span", "timeline-text", row.text));
      button.addEventListener("click", () => {
        elements.sampleAudio.currentTime = row.start;
        elements.sampleAudio.play().catch(() => {});
      });
      fragment.append(button);
      state.timelineRows.push({ button, start: row.start, end: row.end, index });
    });
    elements.timeline.replaceChildren(fragment);
  }

  function clearActiveTimeline() {
    state.timelineRows.forEach(({ button }) => button.removeAttribute("data-active"));
  }

  function syncTimelinePosition() {
    if (!state.timelineRows.length) return;
    const time = Number(elements.sampleAudio.currentTime) || 0;
    let activeIndex = -1;
    for (const row of state.timelineRows) {
      if (time >= row.start && time < row.end) {
        activeIndex = row.index;
        break;
      }
    }
    state.timelineRows.forEach(({ button, index }) => {
      if (index === activeIndex) button.dataset.active = "true";
      else button.removeAttribute("data-active");
    });
  }

  function selectSample(sampleId, updateHash) {
    const sample = data.samples.find((item) => item.id === sampleId) || data.samples[0];
    if (!sample) return;
    state.sampleId = sample.id;
    state.versionId = sample.default_version || sample.versions[0].id;

    elements.sampleList.querySelectorAll(".sample-item").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.sampleId === sample.id ? "true" : "false");
    });
    renderStoryHeader(sample);
    renderVersionSwitch(sample);
    selectVersion(state.versionId);
    renderTranscript(sample);
    renderTimeline(sample);
    if (updateHash) {
      history.replaceState(null, "", `#${sample.id}`);
    }
  }

  function renderVoices() {
    elements.voiceGrid.replaceChildren(
      ...data.voices.map((voice) => {
        const card = node("article", "voice-card");
        const head = node("div", "voice-card-head");
        const identity = node("div");
        identity.append(node("h3", "", voice.name));
        identity.append(node("span", "voice-role", voice.role));
        head.append(identity, node("span", "voice-duration", `${formatDecimal(voice.duration_seconds, 1)} 秒`));

        const description = node("p", "voice-description", voice.description);
        const audio = document.documentElement.namespaceURI === XHTML_NS
          ? document.createElementNS(XHTML_NS, "audio")
          : document.createElement("audio");
        audio.controls = true;
        audio.preload = "none";
        audio.src = voice.audio;
        audio.setAttribute("aria-label", `试听 ${voice.name}`);

        const foot = node("div", "voice-card-foot");
        foot.append(
          node("span", "meta-chip", `${voice.language} / neutral`),
          node("span", "meta-chip", `seed ${voice.seed}`),
          node("span", "meta-chip primary", "参考样音")
        );
        card.append(head, description, audio, foot);
        return card;
      })
    );
  }

  function renderSpecs() {
    elements.specGrid.replaceChildren(
      ...data.specs.map((spec) => {
        const item = node("div", "spec-item");
        item.append(node("dt", "", spec.label));
        const dd = node("dd", "", spec.value);
        dd.append(node("small", "", spec.unit));
        item.append(dd, node("p", "", spec.note));
        return item;
      })
    );

    elements.pipelineVersion.textContent = data.overview.pipeline_version;
    elements.pipelineList.replaceChildren(
      ...data.pipeline.map((step) => {
        const item = node("li", "pipeline-item");
        item.append(node("span", "pipeline-step", step.step));
        item.append(node("h4", "", step.title), node("p", "", step.text));
        return item;
      })
    );

    const systemRows = [
      ["模型", data.overview.model],
      ["预设版本", data.overview.pipeline_version],
      ["MP3 码率", data.overview.mp3_bitrate],
      ["母带格式", `${data.overview.sample_rate_hz / 1000} kHz / ${data.overview.channels} 声道`],
    ];
    elements.systemGrid.replaceChildren(
      ...systemRows.map(([label, value]) => {
        const item = node("div", "system-item");
        item.append(node("dt", "", label), node("dd", "", value));
        return item;
      })
    );
  }

  function activateTab(tabName, moveFocus) {
    elements.tabs.forEach((tab) => {
      const active = tab.dataset.tab === tabName;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
      if (active && moveFocus) tab.focus();
    });
    elements.panels.forEach((panel) => {
      panel.hidden = panel.id !== `panel-${tabName}`;
    });
  }

  function bindTabs() {
    elements.tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab.dataset.tab, false));
      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % elements.tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + elements.tabs.length) % elements.tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = elements.tabs.length - 1;
        activateTab(elements.tabs[nextIndex].dataset.tab, true);
      });
    });
  }

  function init() {
    renderOverview();
    renderSampleList();
    renderVoices();
    renderSpecs();
    bindTabs();

    const hashSample = window.location.hash.replace(/^#/, "");
    const initialSample = data.samples.some((sample) => sample.id === hashSample)
      ? hashSample
      : state.sampleId;
    selectSample(initialSample, false);

    elements.sampleAudio.addEventListener("timeupdate", syncTimelinePosition);
    elements.sampleAudio.addEventListener("seeking", syncTimelinePosition);
  }

  init();
})();
