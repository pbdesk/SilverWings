"use client";

import { Settings } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { type FontKey, fontOptions } from "@/lib/fonts/registry";
import type { ContentLayout, NavbarStyle, SidebarCollapsible, SidebarVariant } from "@/lib/preferences/layout";
import {
  applyContentLayout,
  applyFont,
  applyNavbarStyle,
  applySidebarCollapsible,
  applySidebarVariant,
} from "@/lib/preferences/layout-utils";
import { PREFERENCE_DEFAULTS } from "@/lib/preferences/preferences-config";
import { persistPreference } from "@/lib/preferences/preferences-storage";
import { THEME_PRESET_OPTIONS, type ThemeMode, type ThemePreset } from "@/lib/preferences/theme";
import { applyThemePreset } from "@/lib/preferences/theme-utils";
import { usePreferencesStore } from "@/stores/preferences/preferences-provider";

export function LayoutControls() {
  const themeMode = usePreferencesStore((s) => s.themeMode);
  const resolvedThemeMode = usePreferencesStore((s) => s.resolvedThemeMode);
  const setThemeMode = usePreferencesStore((s) => s.setThemeMode);
  const themePreset = usePreferencesStore((s) => s.themePreset);
  const setThemePreset = usePreferencesStore((s) => s.setThemePreset);
  const contentLayout = usePreferencesStore((s) => s.contentLayout);
  const setContentLayout = usePreferencesStore((s) => s.setContentLayout);
  const navbarStyle = usePreferencesStore((s) => s.navbarStyle);
  const setNavbarStyle = usePreferencesStore((s) => s.setNavbarStyle);
  const variant = usePreferencesStore((s) => s.sidebarVariant);
  const setSidebarVariant = usePreferencesStore((s) => s.setSidebarVariant);
  const collapsible = usePreferencesStore((s) => s.sidebarCollapsible);
  const setSidebarCollapsible = usePreferencesStore((s) => s.setSidebarCollapsible);
  const font = usePreferencesStore((s) => s.font);
  const setFont = usePreferencesStore((s) => s.setFont);

  const onThemePresetChange = async (preset: ThemePreset) => {
    applyThemePreset(preset);
    setThemePreset(preset);
    await persistPreference("theme_preset", preset);
  };

  const onThemeModeChange = async (mode: ThemeMode | "") => {
    if (!mode) {
      return;
    }
    setThemeMode(mode);
    await persistPreference("theme_mode", mode);
  };

  const onContentLayoutChange = async (layout: ContentLayout | "") => {
    if (!layout) {
      return;
    }
    applyContentLayout(layout);
    setContentLayout(layout);
    await persistPreference("content_layout", layout);
  };

  const onNavbarStyleChange = async (style: NavbarStyle | "") => {
    if (!style) {
      return;
    }
    applyNavbarStyle(style);
    setNavbarStyle(style);
    await persistPreference("navbar_style", style);
  };

  const onSidebarStyleChange = async (value: SidebarVariant | "") => {
    if (!value) {
      return;
    }
    setSidebarVariant(value);
    applySidebarVariant(value);
    await persistPreference("sidebar_variant", value);
  };

  const onSidebarCollapseModeChange = async (value: SidebarCollapsible | "") => {
    if (!value) {
      return;
    }
    setSidebarCollapsible(value);
    applySidebarCollapsible(value);
    await persistPreference("sidebar_collapsible", value);
  };

  const onFontChange = async (value: FontKey | "") => {
    if (!value) {
      return;
    }
    applyFont(value);
    setFont(value);
    await persistPreference("font", value);
  };

  const handleRestore = async () => {
    await onThemePresetChange(PREFERENCE_DEFAULTS.theme_preset);
    await onThemeModeChange(PREFERENCE_DEFAULTS.theme_mode);
    await onContentLayoutChange(PREFERENCE_DEFAULTS.content_layout);
    await onNavbarStyleChange(PREFERENCE_DEFAULTS.navbar_style);
    await onSidebarStyleChange(PREFERENCE_DEFAULTS.sidebar_variant);
    await onSidebarCollapseModeChange(PREFERENCE_DEFAULTS.sidebar_collapsible);
    await onFontChange(PREFERENCE_DEFAULTS.font);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="icon">
          <Settings />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end">
        <div className="flex flex-col gap-5">
          <div className="space-y-1.5">
            <h4 className="font-medium text-sm leading-none">Preferences</h4>
            <p className="text-muted-foreground text-xs">Customize your dashboard layout preferences.</p>
          </div>
          <div className="space-y-3 **:data-[slot=toggle-group]:w-full **:data-[slot=toggle-group-item]:flex-1 **:data-[slot=toggle-group-item]:text-xs">
            <div className="space-y-1">
              <Label className="font-medium text-xs">Theme Preset</Label>
              <Select onValueChange={onThemePresetChange} value={themePreset}>
                <SelectTrigger className="w-full text-xs" size="sm">
                  <SelectValue placeholder="Preset" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {THEME_PRESET_OPTIONS.map((preset) => (
                      <SelectItem className="text-xs" key={preset.value} value={preset.value}>
                        <span
                          className="size-2.5 rounded-full"
                          style={{
                            backgroundColor:
                              (resolvedThemeMode ?? "light") === "dark" ? preset.primary.dark : preset.primary.light,
                          }}
                        />
                        {preset.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="font-medium text-xs">Fonts</Label>
              <Select onValueChange={onFontChange} value={font}>
                <SelectTrigger className="w-full text-xs" size="sm">
                  <SelectValue placeholder="Select font" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {fontOptions.map((font) => (
                      <SelectItem className="text-xs" key={font.key} value={font.key}>
                        {font.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="font-medium text-xs">Theme Mode</Label>
              <ToggleGroup
                onValueChange={onThemeModeChange}
                size="sm"
                type="single"
                value={themeMode}
                variant="outline"
              >
                <ToggleGroupItem aria-label="Toggle light" value="light">
                  Light
                </ToggleGroupItem>
                <ToggleGroupItem aria-label="Toggle dark" value="dark">
                  Dark
                </ToggleGroupItem>
                <ToggleGroupItem aria-label="Toggle system" value="system">
                  System
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div className="space-y-1">
              <Label className="font-medium text-xs">Page Layout</Label>
              <ToggleGroup
                onValueChange={onContentLayoutChange}
                size="sm"
                type="single"
                value={contentLayout}
                variant="outline"
              >
                <ToggleGroupItem aria-label="Toggle centered" value="centered">
                  Centered
                </ToggleGroupItem>
                <ToggleGroupItem aria-label="Toggle full-width" value="full-width">
                  Full Width
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div className="space-y-1">
              <Label className="font-medium text-xs">Navbar Behavior</Label>
              <ToggleGroup
                onValueChange={onNavbarStyleChange}
                size="sm"
                type="single"
                value={navbarStyle}
                variant="outline"
              >
                <ToggleGroupItem aria-label="Toggle sticky" value="sticky">
                  Sticky
                </ToggleGroupItem>
                <ToggleGroupItem aria-label="Toggle scroll" value="scroll">
                  Scroll
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div className="space-y-1">
              <Label className="font-medium text-xs">Sidebar Style</Label>
              <ToggleGroup
                onValueChange={onSidebarStyleChange}
                size="sm"
                type="single"
                value={variant}
                variant="outline"
              >
                <ToggleGroupItem aria-label="Toggle inset" value="inset">
                  Inset
                </ToggleGroupItem>
                <ToggleGroupItem aria-label="Toggle sidebar" value="sidebar">
                  Sidebar
                </ToggleGroupItem>
                <ToggleGroupItem aria-label="Toggle floating" value="floating">
                  Floating
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div className="space-y-1">
              <Label className="font-medium text-xs">Sidebar Collapse Mode</Label>
              <ToggleGroup
                onValueChange={onSidebarCollapseModeChange}
                size="sm"
                type="single"
                value={collapsible}
                variant="outline"
              >
                <ToggleGroupItem aria-label="Toggle icon" value="icon">
                  Icon
                </ToggleGroupItem>
                <ToggleGroupItem aria-label="Toggle offcanvas" value="offcanvas">
                  OffCanvas
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <Button className="w-full text-xs" onClick={handleRestore} size="sm" type="button" variant="outline">
              Restore Defaults
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
