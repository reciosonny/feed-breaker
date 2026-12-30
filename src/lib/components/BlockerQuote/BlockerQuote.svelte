<script lang="ts">
    import { getChromeStorage } from "$lib/chromeStorage";
    import type { Quote } from "$lib/types";
    import { cn } from "$lib/utils";

    interface Props {
        class?: string;
    }

    const { class: className }: Props = $props();

    let quote: Quote | null = $state(null);

    const loadRandomQuote = async () => {
        const isEnabled: boolean | undefined = await getChromeStorage('ENABLE_QUOTES');
        if (!isEnabled) {
            return;
        }

        const quotes: Quote[] = (await getChromeStorage('CUSTOM_QUOTES')) ?? [];
        quote = quotes[Math.floor(Math.random() * quotes.length)] ?? null;
    };

    // Runs each time the overlay appears, because the overlay mounts this component
    $effect(() => {
        loadRandomQuote();
    });
</script>

{#if quote}
    <!--
        Text color is inherited so it stays readable in the site's light and dark themes.
        `border-solid` is required: Tailwind's default border style relies on `@property`, which is ignored inside a Shadow DOM.
    -->
    <figure class={cn("max-w-xl border-l-4 border-solid border-accent-200 pl-4", className)}>
        <blockquote class="body-lg leading-relaxed whitespace-pre-line break-words">{quote.quote}</blockquote>
        <figcaption class="body-md mt-1 opacity-70 break-words">&ndash; {quote.author}</figcaption>
    </figure>
{/if}
