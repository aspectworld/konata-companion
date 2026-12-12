// this is my first time using JS so i hope it isnt messy

// like JS version import in python
const vscode = require('vscode');

// const creates a non reassignable variable,
// so we can use it to store our messages
// LINES is the variable with a list of konatas messages
const LINES = {
    indent: [
        "Your indentation's off. Spaces, tabs, pick a side already.",
        "Python's picky about indents. Annoying, right?",
        "Ahh, indent error. Fix it so I can go back to my game.",
    ],
    error: [
        "Eh, something broke. Can't you fix it later?",
        "Bug alert. Not my problem, but... line's red.",
        "That's a boss-fight level error. Good luck."
    ],
    clean: [
        "No errors? Nice. Nap time.",
        "Clean run. That deserves a snack break.",
        "Huh, it works. Don't jinx it."
    ]
};

// takes random item from the array
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

class KonataView {
  // constructor: remember where the extensions folder is
    constructor(extensionUri) { this.extensionUri = extensionUri; }
  
// resolveWebviewView will run when the panel opens. this find the media folder
// and sets up the html and the security rules for webview.
  resolveWebviewView(view) {
    this.view = view;
    const media = vscode.Uri.joinPath(this.extensionUri, 'media');
    view.webview.options = { enableScripts: true, localResourceRoots: [media] };
    const src = name => view.webview.asWebviewUri(vscode.Uri.joinPath(media, name));

    view.webview.html = `<!DOCTYPE html>
<html><body style="display:flex;align-items:center;justify-content:flex-end;gap:16px;padding:10px;">
  <style>
  #bubble {
    background: url("${src('bubble.png')}") no-repeat center / 100% 100%;
    padding: 40px 60px;
    color: #000;
    font-weight: bold;
    font-size: 14px;
    white-space: pre-line;
    max-width: 520px;
    min-width: 140px;
    min-height: 50px;
  }
  
</style>

    <div id="bubble">Hi!</div>
    <img id="sprite" src="${src('konata_idle.png')}" style="height:300px;">
  <script>
    const sprites = {
        idle:   "${src('konata_idle.png')}",
        indent: "${src('konata_indent.png')}",
        error:  "${src('konata_error.png')}",
        happy:  "${src('konata_happy.png')}"
    };
    window.addEventListener('message', e => {
      document.getElementById('sprite').src = sprites[e.data.mood];
      document.getElementById('bubble').textContent = e.data.text;
    });
  </script>
</body></html>`;
  }

// will send a message of the sprites mood and text to the panel, but only
// if the panel exists.
  say(mood, text) {
    if (this.view) this.view.webview.postMessage({ mood, text });
  }
}

// active will run when the python file opens, then it registers the panel under the ID konata.view
function activate(context) {
  const provider = new KonataView(context.extensionUri);
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider('konata.view', provider)
  );

  // making 2 variables that will persist
  let timer;
  let hadErrors = false;

  // will stop if the active editor isnt python.
  // this gets all errors but not warnings, will send a happy message if there are none.
  // it will also listen for error changes, waits 800ms after the last change before it checks again
  const check = () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor || editor.document.languageId !== 'python') return;

    const errors = vscode.languages
      .getDiagnostics(editor.document.uri)
      .filter(d => d.severity === vscode.DiagnosticSeverity.Error);

    if (errors.length === 0) {
      if (hadErrors) provider.say('happy', pick(LINES.clean));
      hadErrors = false;
    } else {
      hadErrors = true;
      const isIndent = errors.some(d => /indent/i.test(d.message));
      const first = errors[0];
      const lineNum = first.range.start.line + 1;
      const count = errors.length > 1 ? ` (+${errors.length - 1} more)` : '';
      const extra = `\n(Line ${lineNum}: ${first.message})${count}`;
      provider.say('error', pick(isIndent ? LINES.indent : LINES.error) + extra);
    }
  };

  context.subscriptions.push(
    vscode.languages.onDidChangeDiagnostics(() => {
      clearTimeout(timer);
      timer = setTimeout(check, 800);
    })
  );
}

// handing the functions to vscode we made to VS
function deactivate() {}

module.exports = { activate, deactivate };