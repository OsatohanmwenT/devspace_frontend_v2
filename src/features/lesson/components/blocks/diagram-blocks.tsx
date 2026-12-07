import type { DiagramBlock, DiagramEdge, DiagramNode, ProcessFlowBlock } from "~/types/lesson-blocks";

function NodeCard({ node }: { node: DiagramNode }) {
  return (
    <div className="rounded-lg border border-[#e1e1e1] bg-white px-3 py-2 text-[13px] font-semibold text-neutral-800 dark:border-night-line dark:bg-night-card dark:text-night-ink">
      {node.label}
      {node.fields && (
        <ul className="m-0 mt-1.5 grid list-none gap-0.5 p-0 text-xs leading-snug font-normal text-ink-soft dark:text-night-soft">
          {node.fields.map((field) => (
            <li key={field}>{field}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Arrow({ down }: { down?: boolean }) {
  return (
    <span className={`inline-block flex-none text-[17px] text-[#6699ec] ${down ? "ml-3 rotate-90" : "max-tab:ml-3 max-tab:rotate-90"}`} aria-hidden="true">
      →
    </span>
  );
}

// True when the edges run straight through the nodes in the order given.
const isChain = (nodes: DiagramNode[], edges: DiagramEdge[]) => edges.length === nodes.length - 1 && edges.every((edge, index) => edge.from === nodes[index].id && edge.to === nodes[index + 1].id);

// Nodes placed where the author put them, snapped to a grid of their positions.
function Placed({ nodes, positions }: { nodes: DiagramNode[]; positions: NonNullable<DiagramBlock["positions"]> }) {
  const axis = (key: "x" | "y") => [...new Set(Object.values(positions).map((position) => position[key]))].sort((a, b) => a - b);
  const [xs, ys] = [axis("x"), axis("y")];

  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${xs.length}, minmax(0, 1fr))` }}>
      {nodes.map((node) => {
        const position = positions[node.id];
        return (
          position && (
            <div key={node.id} className="grid" style={{ gridColumn: xs.indexOf(position.x) + 1, gridRow: ys.indexOf(position.y) + 1 }}>
              <NodeCard node={node} />
            </div>
          )
        );
      })}
    </div>
  );
}

// Who connects to whom, for shapes a straight line of boxes can't show. A
// label every edge shares (such as "sequence flow") says nothing, so it is left out.
function Connections({ nodes, edges }: { nodes: DiagramNode[]; edges: DiagramEdge[] }) {
  const label = (id: string) => nodes.find((node) => node.id === id)?.label ?? id;
  const sameLabel = edges.every((edge) => edge.label === edges[0].label);
  return (
    <ul className="m-0 grid list-none gap-1.5 p-0">
      {edges.map((edge, index) => (
        <li key={index} className="flex flex-wrap items-center gap-x-2 text-[13px] text-ink-soft dark:text-night-soft">
          <span className="font-medium text-neutral-800 dark:text-night-ink">{label(edge.from)}</span>
          <Arrow />
          <span className="sr-only">to</span>
          <span className="font-medium text-neutral-800 dark:text-night-ink">{label(edge.to)}</span>
          {((!sameLabel && edge.label) || edge.cardinality) && <span>· {[!sameLabel && edge.label, edge.cardinality].filter(Boolean).join(", ")}</span>}
        </li>
      ))}
    </ul>
  );
}

// Any boxes-and-arrows picture. A straight flow reads as a line of steps, down
// the page when it is long. Other shapes list how they connect, with a box only
// for what that list can't show: a node's fields, or a node on its own.
export function NodeMap({ block }: { block: DiagramBlock | ProcessFlowBlock }) {
  const { nodes, edges } = block;
  const positions = block.type === "diagram" ? block.positions : undefined;
  const chain = edges.length > 0 && isChain(nodes, edges);
  const down = (block.type === "process_flow" && block.direction === "TB") || nodes.length > 4 || nodes.some((node) => node.label.length > 32);
  const boxed = nodes.filter((node) => node.fields || !edges.some((edge) => edge.from === node.id || edge.to === node.id));

  return (
    <figure className="m-0 grid gap-3 rounded-xl border border-[#e1e1e1] bg-[#f5f5f5] p-3.5 dark:border-night-line dark:bg-[#262626]" aria-label={block.alt_text}>
      {block.title && <figcaption className="text-[13px] font-semibold text-neutral-800 dark:text-night-ink">{block.title}</figcaption>}
      {positions ? (
        <Placed nodes={nodes} positions={positions} />
      ) : chain ? (
        <ol className={`m-0 flex list-none gap-2 p-0 ${down ? "flex-col items-start" : "flex-wrap items-center max-tab:flex-col max-tab:items-start"}`}>
          {nodes.map((node, index) => (
            <li key={node.id} className={`flex gap-2 ${down ? "flex-col items-start" : "items-center max-tab:flex-col max-tab:items-start"}`}>
              <NodeCard node={node} />
              {index < nodes.length - 1 && <Arrow down={down} />}
            </li>
          ))}
        </ol>
      ) : (
        boxed.length > 0 && (
          <div className="flex flex-wrap items-start gap-2">
            {boxed.map((node) => (
              <NodeCard key={node.id} node={node} />
            ))}
          </div>
        )
      )}
      {!chain && edges.length > 0 && <Connections nodes={nodes} edges={edges} />}
    </figure>
  );
}
