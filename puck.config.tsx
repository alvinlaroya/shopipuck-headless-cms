import type { Config } from "@measured/puck";
import { DropZone } from "@measured/puck";

// custom components
import CollectionList from "./app/components/sections/CollectionList";
import CollectionCard from "./app/components/product-cards/CollectionCard";
import Banner from "./app/components/banners/Banner";


type Props = {
  HeadingBlock: { title: string };
  CollectionCard: { title: string, subtitle: string; };
  CollectionList: { column: number };
  Banner: { content: string };
};

export const config: Config<Props> = {
  components: {
    HeadingBlock: {
      fields: {
        title: { type: "text" },
      },
      defaultProps: {
        title: "Heading",
      },
      render: ({ title }) => (
        <div style={{ padding: 64 }}>
          <h1>{title}</h1>
        </div>
      ),
    },
    CollectionCard: {
      fields: {
        title: { type: "text" },
        subtitle: { type: "text" },
      },
      defaultProps: {
        title: "Cart Title",
        subtitle: "Subtitle"
      },
      render: ({ title, subtitle }) => (
        <CollectionCard title={title} subtitle={subtitle} />
      )
    },
    CollectionList: {
      fields: {
        column: { type: "number" },
      },
      defaultProps: {
        column: 4
      },
      render: ({ column }) => (
        <CollectionList column={column}>
          <DropZone zone="my-content" allow={["CollectionCard"]} />
        </CollectionList>
      )
    },
    Banner: {
      fields: {
        content: { type: "text" },
      },
      defaultProps: {
        content: "This is banner content"
      },
      render: ({ content }) => (
        <Banner content={content} />
      )
    }
  },
};

export default config;
