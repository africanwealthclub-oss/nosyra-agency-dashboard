"use client";

import { useState } from "react";
import ActionCard from "@/components/ActionCard";
import SectionHeader from "@/components/SectionHeader";
import { ChannelDetailModal } from "@/components/modals";
import { CHANNELS, type Channel } from "@/lib/data";

/** Content (§15.1): 4 channel cards, each opening the ChannelDetail modal. */
export default function ContentPage() {
  const [selected, setSelected] = useState<Channel | null>(null);

  const openChannel = (channel: Channel) => setSelected(channel);
  const onCardKeyDown = (event: React.KeyboardEvent, channel: Channel) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openChannel(channel);
    }
  };

  return (
    <>
      <section aria-labelledby="content-title" className="flex flex-col gap-4">
        <SectionHeader id="content-title" eyebrow="Content · Four channels" title="Content channels" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CHANNELS.map((channel) => (
            <div
              key={channel.id}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${channel.title}`}
              onClick={() => openChannel(channel)}
              onKeyDown={(event) => onCardKeyDown(event, channel)}
              className="cursor-pointer"
            >
              <ActionCard {...channel} footer="View details ›" />
            </div>
          ))}
        </div>
      </section>

      {selected && (
        <ChannelDetailModal channel={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
