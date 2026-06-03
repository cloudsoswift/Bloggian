"use client";

import {
  MDXEditor,
  MDXEditorMethods,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  thematicBreakPlugin,
  markdownShortcutPlugin,
  toolbarPlugin,
  UndoRedo,
  BoldItalicUnderlineToggles,
  BlockTypeSelect,
  CodeToggle,
  CreateLink,
  ListsToggle,
  Separator,
  codeBlockPlugin,
  codeMirrorPlugin,
  InsertCodeBlock,
  frontmatterPlugin,
  sandpackPlugin,
  InsertSandpack
} from "@mdxeditor/editor";
import "@mdxeditor/editor/style.css";
import { useRef } from "react";

interface EditorProps {
  markdown: string;
  onChange: (markdown: string) => void;
}

const defaultSnippetContent = `
export default function App() {
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
    </div>
  );
}
`.trim();

const reactSandpackConfig = {
  defaultPreset: 'react',
  presets: [
    {
      label: 'React',
      name: 'react',
      meta: 'live react',
      sandpackTemplate: 'react',
      sandpackTheme: 'light',
      snippetFileName: '/App.js',
      snippetLanguage: 'jsx',
      initialSnippetContent: defaultSnippetContent
    },
    {
      label: 'Vanilla JS',
      name: 'vanilla',
      meta: 'live js',
      sandpackTemplate: 'vanilla',
      sandpackTheme: 'light',
      snippetFileName: '/index.js',
      snippetLanguage: 'javascript',
      initialSnippetContent: 'console.log("Hello World!");'
    }
  ]
};

export default function Editor({ markdown, onChange }: EditorProps) {
  const ref = useRef<MDXEditorMethods>(null);

  return (
    <div className="border rounded-md bg-background min-h-[500px]">
      <MDXEditor
        ref={ref}
        markdown={markdown}
        onChange={onChange}
        plugins={[
          frontmatterPlugin(),
          headingsPlugin(),
          listsPlugin(),
          quotePlugin(),
          thematicBreakPlugin(),
          markdownShortcutPlugin(),
          codeBlockPlugin({ defaultCodeBlockLanguage: 'txt' }),
          sandpackPlugin({ sandpackConfig: reactSandpackConfig }),
          codeMirrorPlugin({ codeBlockLanguages: { js: 'JavaScript', css: 'CSS', txt: 'text', ts: 'TypeScript', tsx: 'TypeScript (React)', json: 'JSON', bash: 'Bash', shell: 'Shell', html: 'HTML' } }),
          toolbarPlugin({
            toolbarContents: () => (
              <>
                <UndoRedo />
                <Separator />
                <BoldItalicUnderlineToggles />
                <Separator />
                <BlockTypeSelect />
                <Separator />
                <CodeToggle />
                <InsertCodeBlock />
                <InsertSandpack />
                <CreateLink />
                <Separator />
                <ListsToggle />
              </>
            ),
          }),
        ]}
        contentEditableClassName="prose prose-lg dark:prose-invert max-w-none min-h-[500px] p-4 focus:outline-none"
      />
    </div>
  );
}
