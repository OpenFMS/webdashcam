import { Button } from "@/components/ui/button";
import { CONTENT } from "@/lib/content";
import { Download as DownloadIcon, Monitor, Command } from "lucide-react";
import ReleaseInfo from "@/lib/version.json";

export default function Download() {
    return (
        <section id="download" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                    {CONTENT.download.title}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
                    {CONTENT.download.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-6">
                    {ReleaseInfo.downloads.map((btn) => (
                        <Button
                            key={btn.label}
                            size="lg"
                            className="h-auto py-4 px-8 text-lg gap-3"
                            asChild
                        >
                            <a href={btn.url}>
                                {btn.os === "mac" ? <Command className="w-6 h-6" /> : <Monitor className="w-6 h-6" />}
                                <div className="flex flex-col items-start leading-none">
                                    <span className="text-xs opacity-70">Get it for</span>
                                    <span className="font-bold">{btn.label.replace("Download for ", "")}</span>
                                </div>
                                <DownloadIcon className="w-5 h-5 ml-2 opacity-50" />
                            </a>
                        </Button>
                    ))}
                </div>

                <p className="mt-8 text-sm text-muted-foreground">
                    Current Version: {ReleaseInfo.version}
                </p>
            </div>
        </section>
    );
}
