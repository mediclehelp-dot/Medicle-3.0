
import json

transcript_path = r"C:\Users\elite\.gemini\antigravity\brain\86172450-951e-4095-822a-54a1ee0e82f5\.system_generated\logs\transcript_full.jsonl"
edits = []

with open(transcript_path, "r", encoding="utf-8") as f:
    for line in f:
        try:
            entry = json.loads(line.strip())
            if entry.get("type") == "PLANNER_RESPONSE":
                for tc in entry.get("tool_calls", []):
                    if tc.get("name") in ["replace_file_content", "multi_replace_file_content"]:
                        args = tc.get("args", {})
                        if "Homepage.jsx" in args.get("TargetFile", ""):
                            edits.append({
                                "Instruction": args.get("Instruction", ""),
                                "Chunks": args.get("ReplacementChunks", [args])
                            })
        except Exception:
            pass

with open("edits_log.md", "w", encoding="utf-8") as f:
    for i, e in enumerate(edits):
        f.write("## Edit " + str(i+1) + "\n**Instruction:** " + e["Instruction"] + "\n\n")
        for chunk in e["Chunks"]:
            f.write("```jsx\n// TARGET\n" + chunk.get("TargetContent", "") + "\n// REPLACEMENT\n" + chunk.get("ReplacementContent", "") + "\n```\n\n")

