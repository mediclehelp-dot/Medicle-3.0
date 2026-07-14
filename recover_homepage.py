
import json

transcript_path = r"C:\Users\elite\.gemini\antigravity\brain\86172450-951e-4095-822a-54a1ee0e82f5\.system_generated\logs\transcript_full.jsonl"
target_file = r"c:\Users\elite\OneDrive\Desktop\badabump\Homepage.jsx"

# First, we need to read the initial content of Homepage.jsx (before edits).
# We assume the current Homepage.jsx is the initial state since git status showed it was unmodified.
try:
    with open(target_file, "r", encoding="utf-8") as f:
        content = f.read()
except FileNotFoundError:
    print("Homepage.jsx not found")
    exit()

def apply_chunk(content, chunk):
    start = chunk.get("StartLine", 1)
    end = chunk.get("EndLine", 1)
    target = chunk.get("TargetContent", "")
    replacement = chunk.get("ReplacementContent", "")
    
    # We find the target within the line range
    lines = content.split("\n")
    # For safety, let just use string replace on the whole content as TargetContent should be unique
    if target in content:
        return content.replace(target, replacement)
    else:
        # try normalize newlines
        target_norm = target.replace("\r\n", "\n")
        content_norm = content.replace("\r\n", "\n")
        if target_norm in content_norm:
            return content_norm.replace(target_norm, replacement.replace("\r\n", "\n"))
        print(f"Warning: could not find target content: {repr(target[:50])}")
        return content

# Read transcript
applied_count = 0
with open(transcript_path, "r", encoding="utf-8") as f:
    for line in f:
        try:
            entry = json.loads(line.strip())
            if entry.get("type") == "PLANNER_RESPONSE":
                tool_calls = entry.get("tool_calls", [])
                for tc in tool_calls:
                    if tc.get("name") in ["replace_file_content", "multi_replace_file_content"]:
                        args = tc.get("args", {})
                        if "Homepage.jsx" in args.get("TargetFile", ""):
                            # apply changes
                            if "ReplacementChunks" in args:
                                for chunk in args["ReplacementChunks"]:
                                    content = apply_chunk(content, chunk)
                                    applied_count += 1
                            elif "TargetContent" in args:
                                content = apply_chunk(content, args)
                                applied_count += 1
        except Exception as e:
            pass

print(f"Applied {applied_count} edits.")
with open("Homepage_recovered.jsx", "w", encoding="utf-8") as f:
    f.write(content)
print("Saved to Homepage_recovered.jsx")

