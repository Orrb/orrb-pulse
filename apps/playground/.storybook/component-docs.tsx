import React from "react";
import {
  Title,
  Description,
  Primary,
  Canvas,
  Controls,
  Stories,
  useOf,
} from "@storybook/addon-docs/blocks";
import "./component-docs.css";

type PublicDoc = {
  name: string;
  moduleName: string;
  guidance: { overview: string; usage: string; accessibility: string };
  examples: {
    code: string;
    imports: string;
    setup: string;
    name: string;
    storyKey: string;
    showInDocs?: boolean;
  }[];
};

/** Use Storybook's native Canvas, Controls and Source blocks so edits and reset
 * operate on the same story args. Additional stories mount only when opened. */
export function ComponentDocs() {
  const { preparedMeta, csfFile } = useOf("meta", ["meta"]);
  const id = preparedMeta.parameters?.pulseDocId as string | undefined;
  const playground = csfFile.moduleExports.Playground;
  const [doc, setDoc] = React.useState<PublicDoc | null>(null);

  React.useEffect(() => {
    setDoc(null);
    if (!id) return;
    const controller = new AbortController();
    fetch("./components/" + encodeURIComponent(id) + ".json", {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Documentation unavailable");
        return response.json();
      })
      .then(setDoc)
      .catch(() => {});
    return () => controller.abort();
  }, [id]);

  if (!id || !playground)
    return (
      <>
        <Title />
        <Description />
        <Primary />
        <Controls />
        <Stories />
      </>
    );

  return (
    <div className="pulse-docs" key={id}>
      <Title />
      <Description />
      <Canvas
        of={playground}
        sourceState="hidden"
        withToolbar
        layout="fullscreen"
      />
      <section aria-label="Properties" className="pulse-docs-controls">
        <h2>Properties</h2>
        <Controls of={playground} />
      </section>
      {doc && doc.examples.length > 1 && (
        <section aria-label="Variants and states">
          <h2>Variants &amp; states</h2>
          {doc.examples
            .slice(1)
            .map((example, index) =>
              example.showInDocs === false ? null : (
                <Variant
                  key={example.storyKey}
                  name={example.name}
                  story={csfFile.moduleExports["Example" + (index + 1)]}
                />
              ),
            )}
        </section>
      )}
      {doc?.examples[0] && (
        <section aria-label="Usage and accessibility">
          <h2>Usage</h2>
          {doc.guidance.usage && <p>{doc.guidance.usage}</p>}
          {doc.guidance.accessibility && (
            <>
              <h2>Accessibility</h2>
              <p>{doc.guidance.accessibility}</p>
            </>
          )}
        </section>
      )}
    </div>
  );
}

function Variant({
  name,
  story,
}: {
  name: string;
  story: React.ComponentProps<typeof Canvas>["of"];
}) {
  const [open, setOpen] = React.useState(false);
  if (!story) return null;
  return (
    <details
      className="pulse-docs-disclosure"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>{name}</summary>
      {open && (
        <Canvas
          of={story}
          sourceState="hidden"
          withToolbar
          layout="fullscreen"
        />
      )}
    </details>
  );
}
