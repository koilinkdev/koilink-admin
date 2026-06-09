import { useState } from "react";
import { Search, Edit, Trash2, Plus, Upload, X, Edit2 } from "lucide-react";
import { Switch } from "@components/ui/switch";
import { Button } from "@components/ui/button";
import { Badge } from "@components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";
import { Radio } from "@components/Radio";
import { toast } from "sonner";
import { ImageWithFallback } from "@components/figma/ImageWithFallback";

type AvatarType = "3D" | "2D";
type AvatarStatus = "active" | "inactive";

interface Avatar {
  id: string;
  name: string;
  type: AvatarType;
  status: AvatarStatus;
  description: string;
  imageUrl: string;
  videoUrl?: string;
}

export function AvatarManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAvatar, setEditingAvatar] = useState<Avatar | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingAvatar, setDeletingAvatar] = useState<Avatar | null>(null);

  const [avatars, setAvatars] = useState<Avatar[]>([
    {
      id: "1",
      name: "Professor Lumen",
      type: "3D",
      status: "active",
      description:
        "Distinguished professor character with vintage styling and authoritative presence",
      imageUrl:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      videoUrl: "",
    },
    {
      id: "2",
      name: "Kiki Kai",
      type: "3D",
      status: "active",
      description:
        "Cheerful and energetic character with playful gestures and vibrant personality",
      imageUrl:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      videoUrl: "",
    },
    {
      id: "3",
      name: "Claire Sterling",
      type: "3D",
      status: "active",
      description: "Professional business character with confident demeanor",
      imageUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      videoUrl: "",
    },
    {
      id: "4",
      name: "Sage Zenari",
      type: "3D",
      status: "active",
      description: "Modern athletic character with casual styling",
      imageUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      videoUrl: "",
    },
    {
      id: "5",
      name: "An Yi",
      type: "2D",
      status: "inactive",
      description: "Elegant anime-style character with detailed artwork",
      imageUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
      videoUrl: "",
    },
    {
      id: "6",
      name: "Raeko Akai",
      type: "2D",
      status: "inactive",
      description: "Cute anime character with vibrant blue hair",
      imageUrl:
        "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop",
      videoUrl: "",
    },
  ]);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    type: "3D" as AvatarType,
    description: "",
    videoFile: null as File | null,
    imageFile: null as File | null,
    cameraAngles: {
      default: null as File | null,
      angle1: null as File | null,
      angle2: null as File | null,
      angle3: null as File | null,
      angle4: null as File | null,
    },
    brand: "business",
    psUrl: "",
    index: 1,
    avatarId: "",
    voiceId: "",
    knowledgeBaseId: "",
  });

  const filteredAvatars = avatars.filter((avatar) => {
    const matchesSearch = avatar.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const handleOpenModal = (avatar?: Avatar) => {
    if (avatar) {
      setEditingAvatar(avatar);
      setFormData({
        name: avatar.name,
        type: avatar.type,
        description: avatar.description,
        videoFile: null,
        imageFile: null,
        cameraAngles: {
          default: null,
          angle1: null,
          angle2: null,
          angle3: null,
          angle4: null,
        },
        brand: "business",
        psUrl: "",
        index: 1,
        avatarId: avatar.id,
        voiceId: "",
        knowledgeBaseId: "",
      });
    } else {
      setEditingAvatar(null);
      setFormData({
        name: "",
        type: "3D",
        description: "",
        videoFile: null,
        imageFile: null,
        cameraAngles: {
          default: null,
          angle1: null,
          angle2: null,
          angle3: null,
          angle4: null,
        },
        brand: "business",
        psUrl: "",
        index: 1,
        avatarId: "",
        voiceId: "",
        knowledgeBaseId: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAvatar(null);
    setFormData({
      name: "",
      type: "3D",
      description: "",
      videoFile: null,
      imageFile: null,
      cameraAngles: {
        default: null,
        angle1: null,
        angle2: null,
        angle3: null,
        angle4: null,
      },
      brand: "business",
      psUrl: "",
      index: 1,
      avatarId: "",
      voiceId: "",
      knowledgeBaseId: "",
    });
  };

  const handleSaveAvatar = () => {
    if (!formData.name) {
      toast.error("Please enter an avatar name");
      return;
    }

    if (!formData.description) {
      toast.error("Please enter a description");
      return;
    }

    if (editingAvatar) {
      // Update existing avatar
      setAvatars(
        avatars.map((a) =>
          a.id === editingAvatar.id
            ? {
                ...a,
                name: formData.name,
                type: formData.type,
                description: formData.description,
              }
            : a
        )
      );
      toast.success("Avatar updated successfully");
    } else {
      // Add new avatar
      const newAvatar: Avatar = {
        id: String(avatars.length + 1),
        name: formData.name,
        type: formData.type,
        description: formData.description,
        status: "active",
        imageUrl:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop",
        videoUrl: "",
      };
      setAvatars([...avatars, newAvatar]);
      toast.success("Avatar added successfully");
    }

    handleCloseModal();
  };

  const handleToggleStatus = (id: string) => {
    setAvatars(
      avatars.map((a) =>
        a.id === id
          ? { ...a, status: a.status === "active" ? "inactive" : "active" }
          : a
      )
    );
    const avatar = avatars.find((a) => a.id === id);
    toast.success(
      `${avatar?.name} ${avatar?.status === "active" ? "deactivated" : "activated"}`
    );
  };

  const handleDeleteAvatar = (id: string, name: string) => {
    setAvatars(avatars.filter((a) => a.id !== id));
    toast.success(`${name} deleted`);
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, videoFile: file });
      toast.success("Video uploaded");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, imageFile: file });
      toast.success("Image uploaded");
    }
  };

  const handleCameraAnglesUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    angleKey: keyof typeof formData.cameraAngles
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (3MB max)
      if (file.size > 3 * 1024 * 1024) {
        toast.error("File size must be less than 3MB");
        return;
      }
      setFormData({
        ...formData,
        cameraAngles: {
          ...formData.cameraAngles,
          [angleKey]: file,
        },
      });
      toast.success("Image uploaded");
    }
  };

  const removeCameraAngle = (
    angleKey: keyof typeof formData.cameraAngles
  ) => {
    setFormData({
      ...formData,
      cameraAngles: {
        ...formData.cameraAngles,
        [angleKey]: null,
      },
    });
    toast.success("Image removed");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Avatar Management
          </h1>
          <p className="text-muted-foreground">
            Manage AI avatars for your platform
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Avatar
        </button>
      </div>

      {/* Search */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search avatars..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Avatar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAvatars.length > 0 ? (
          filteredAvatars.map((avatar) => (
            <div
              key={avatar.id}
              className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
            >
              {/* Header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground">{avatar.name}</h3>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={avatar.status === "active"}
                    onCheckedChange={() => handleToggleStatus(avatar.id)}
                  />
                  <button
                    onClick={() => handleOpenModal(avatar)}
                    className="p-1.5 hover:bg-muted rounded-md transition-colors"
                  >
                    <Edit className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                  </button>
                  <button
                    onClick={() => {
                      setDeletingAvatar(avatar);
                      setIsDeleteModalOpen(true);
                    }}
                    className="p-1.5 hover:bg-muted rounded-md transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-muted-foreground hover:text-red-500" />
                  </button>
                </div>
              </div>

              {/* Image */}
              <div className="relative aspect-square bg-muted">
                <ImageWithFallback
                  src={avatar.imageUrl}
                  alt={avatar.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Footer */}
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-mono text-foreground">{avatar.type}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <Badge
                    variant="outline"
                    className={
                      avatar.status === "active"
                        ? "bg-green-500/10 text-green-500 border-green-500/20"
                        : "bg-gray-500/10 text-gray-400 border-gray-500/20"
                    }
                  >
                    {avatar.status === "active" ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-12">
            <Search className="w-12 h-12 text-muted-foreground/50 mb-4" />
            <p className="text-sm text-muted-foreground">No avatars found</p>
          </div>
        )}
      </div>

      {/* Edit Avatar Modal */}
      <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
        <DialogContent className="minimal-scrollbar sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingAvatar ? "Edit Avatar" : "Add Avatar"}
            </DialogTitle>
            <DialogDescription>
              Configure avatar settings, appearance, and voice parameters.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Avatar Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Avatar Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter avatar name"
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Enter description"
                rows={4}
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            {/* Type Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Type</label>
              <div className="flex gap-4">
                <Radio
                  name="avatarType"
                  value="2D"
                  checked={formData.type === "2D"}
                  onChange={(value) =>
                    setFormData({ ...formData, type: value as AvatarType })
                  }
                  label="2D Avatar"
                />
                <Radio
                  name="avatarType"
                  value="3D"
                  checked={formData.type === "3D"}
                  onChange={(value) =>
                    setFormData({ ...formData, type: value as AvatarType })
                  }
                  label="3D Avatar"
                />
              </div>
            </div>

            {/* 2D Avatar Specific Fields */}
            {formData.type === "2D" && (
              <div className="bg-blue-950/20 border border-blue-900/30 rounded-lg p-4 space-y-4">
                {/* Avatar ID and Voice ID in a grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Avatar ID */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Avatar ID
                    </label>
                    <input
                      type="text"
                      value={formData.avatarId}
                      onChange={(e) =>
                        setFormData({ ...formData, avatarId: e.target.value })
                      }
                      placeholder="Enter avatar ID"
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <p className="text-xs text-blue-400">
                      Optional: Unique identifier for 2D avatar
                    </p>
                  </div>

                  {/* Voice ID */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Voice ID
                    </label>
                    <input
                      type="text"
                      value={formData.voiceId}
                      onChange={(e) =>
                        setFormData({ ...formData, voiceId: e.target.value })
                      }
                      placeholder="Enter voice ID"
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <p className="text-xs text-blue-400">
                      Optional: Voice identifier for 2D avatar
                    </p>
                  </div>
                </div>

                {/* Knowledge Base ID */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Knowledge Base ID
                  </label>
                  <input
                    type="text"
                    value={formData.knowledgeBaseId}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        knowledgeBaseId: e.target.value,
                      })
                    }
                    placeholder="Enter knowledge base ID"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <p className="text-xs text-blue-400">
                    Optional: Knowledge base identifier for 2D avatar
                  </p>
                </div>
              </div>
            )}

            {/* Video Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Upload Video
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                <input
                  type="file"
                  id="video-upload"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  className="hidden"
                />
                <label
                  htmlFor="video-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <Upload className="w-8 h-8 text-muted-foreground" />
                  <div className="text-sm text-foreground">
                    Click to upload video or drag and drop
                  </div>
                  <div className="text-xs text-muted-foreground">
                    MP4, MOV or WEBM
                  </div>
                </label>
                {formData.videoFile && (
                  <div className="mt-3 text-xs text-green-500">
                    {formData.videoFile.name}
                  </div>
                )}
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Upload Image
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                <input
                  type="file"
                  id="image-upload"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <Upload className="w-8 h-8 text-muted-foreground" />
                  <div className="text-sm text-foreground">
                    Click to upload image or drag and drop
                  </div>
                  <div className="text-xs text-muted-foreground">
                    PNG, JPG or GIF
                  </div>
                </label>
                {formData.imageFile && (
                  <div className="mt-3 text-xs text-green-500">
                    {formData.imageFile.name}
                  </div>
                )}
              </div>
            </div>

            {/* Camera Angles Upload */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Camera Angles
              </label>

              {/* Individual Camera Angle Slots */}
              <div className="grid grid-cols-5 gap-2">
                {/* Default */}
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground text-center">
                    Default
                  </div>
                  <div className="relative group aspect-[4/5] bg-muted rounded-md border border-border overflow-hidden">
                    {formData.cameraAngles.default ? (
                      <>
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-muted-foreground p-1 text-center break-words">
                          {formData.cameraAngles.default.name.substring(0, 15)}...
                        </div>
                        <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <label
                            htmlFor="camera-default"
                            className="p-1 bg-blue-600 rounded cursor-pointer hover:bg-blue-700 transition-colors"
                          >
                            <Edit2 className="w-3 h-3 text-white" />
                          </label>
                          <button
                            onClick={() => removeCameraAngle("default")}
                            className="p-1 bg-red-600 rounded hover:bg-red-700 transition-colors"
                          >
                            <Trash2 className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <label
                        htmlFor="camera-default"
                        className="w-full h-full flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors"
                      >
                        <Upload className="w-6 h-6 text-muted-foreground" />
                      </label>
                    )}
                    <input
                      type="file"
                      id="camera-default"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleCameraAnglesUpload(e, "default")}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Angle 1 */}
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground text-center">
                    Angle 1
                  </div>
                  <div className="relative group aspect-[4/5] bg-muted rounded-md border border-border overflow-hidden">
                    {formData.cameraAngles.angle1 ? (
                      <>
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-muted-foreground p-1 text-center break-words">
                          {formData.cameraAngles.angle1.name.substring(0, 15)}...
                        </div>
                        <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <label
                            htmlFor="camera-angle1"
                            className="p-1 bg-blue-600 rounded cursor-pointer hover:bg-blue-700 transition-colors"
                          >
                            <Edit2 className="w-3 h-3 text-white" />
                          </label>
                          <button
                            onClick={() => removeCameraAngle("angle1")}
                            className="p-1 bg-red-600 rounded hover:bg-red-700 transition-colors"
                          >
                            <Trash2 className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <label
                        htmlFor="camera-angle1"
                        className="w-full h-full flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors"
                      >
                        <Upload className="w-6 h-6 text-muted-foreground" />
                      </label>
                    )}
                    <input
                      type="file"
                      id="camera-angle1"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleCameraAnglesUpload(e, "angle1")}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Angle 2 */}
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground text-center">
                    Angle 2
                  </div>
                  <div className="relative group aspect-[4/5] bg-muted rounded-md border border-border overflow-hidden">
                    {formData.cameraAngles.angle2 ? (
                      <>
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-muted-foreground p-1 text-center break-words">
                          {formData.cameraAngles.angle2.name.substring(0, 15)}...
                        </div>
                        <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <label
                            htmlFor="camera-angle2"
                            className="p-1 bg-blue-600 rounded cursor-pointer hover:bg-blue-700 transition-colors"
                          >
                            <Edit2 className="w-3 h-3 text-white" />
                          </label>
                          <button
                            onClick={() => removeCameraAngle("angle2")}
                            className="p-1 bg-red-600 rounded hover:bg-red-700 transition-colors"
                          >
                            <Trash2 className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <label
                        htmlFor="camera-angle2"
                        className="w-full h-full flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors"
                      >
                        <Upload className="w-6 h-6 text-muted-foreground" />
                      </label>
                    )}
                    <input
                      type="file"
                      id="camera-angle2"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleCameraAnglesUpload(e, "angle2")}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Angle 3 */}
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground text-center">
                    Angle 3
                  </div>
                  <div className="relative group aspect-[4/5] bg-muted rounded-md border border-border overflow-hidden">
                    {formData.cameraAngles.angle3 ? (
                      <>
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-muted-foreground p-1 text-center break-words">
                          {formData.cameraAngles.angle3.name.substring(0, 15)}...
                        </div>
                        <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <label
                            htmlFor="camera-angle3"
                            className="p-1 bg-blue-600 rounded cursor-pointer hover:bg-blue-700 transition-colors"
                          >
                            <Edit2 className="w-3 h-3 text-white" />
                          </label>
                          <button
                            onClick={() => removeCameraAngle("angle3")}
                            className="p-1 bg-red-600 rounded hover:bg-red-700 transition-colors"
                          >
                            <Trash2 className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <label
                        htmlFor="camera-angle3"
                        className="w-full h-full flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors"
                      >
                        <Upload className="w-6 h-6 text-muted-foreground" />
                      </label>
                    )}
                    <input
                      type="file"
                      id="camera-angle3"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleCameraAnglesUpload(e, "angle3")}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Angle 4 */}
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground text-center">
                    Angle 4
                  </div>
                  <div className="relative group aspect-[4/5] bg-muted rounded-md border border-border overflow-hidden">
                    {formData.cameraAngles.angle4 ? (
                      <>
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-muted-foreground p-1 text-center break-words">
                          {formData.cameraAngles.angle4.name.substring(0, 15)}...
                        </div>
                        <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <label
                            htmlFor="camera-angle4"
                            className="p-1 bg-blue-600 rounded cursor-pointer hover:bg-blue-700 transition-colors"
                          >
                            <Edit2 className="w-3 h-3 text-white" />
                          </label>
                          <button
                            onClick={() => removeCameraAngle("angle4")}
                            className="p-1 bg-red-600 rounded hover:bg-red-700 transition-colors"
                          >
                            <Trash2 className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <label
                        htmlFor="camera-angle4"
                        className="w-full h-full flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors"
                      >
                        <Upload className="w-6 h-6 text-muted-foreground" />
                      </label>
                    )}
                    <input
                      type="file"
                      id="camera-angle4"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleCameraAnglesUpload(e, "angle4")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Helper text */}
              <p className="text-xs text-blue-400">
                Images up to 3MB each. Accepted formats: JPG, PNG, WebP.
              </p>
            </div>

            {/* Brand Dropdown */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Brand
              </label>
              <Select
                value={formData.brand}
                onValueChange={(value) => setFormData({ ...formData, brand: value })}
              >
                <SelectTrigger className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                  <SelectValue>{formData.brand}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="entertainment">Entertainment</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* PS URL */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                PS URL
              </label>
              <input
                type="text"
                value={formData.psUrl}
                onChange={(e) =>
                  setFormData({ ...formData, psUrl: e.target.value })
                }
                placeholder="https://share-arcware.cloudxr/share=..."
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Index */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Index
              </label>
              <input
                type="number"
                value={formData.index}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    index: parseInt(e.target.value) || 1,
                  })
                }
                min="1"
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button
              onClick={handleCloseModal}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveAvatar}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
            >
              {editingAvatar ? "Update Avatar" : "Add Avatar"}
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader>
            <DialogTitle>Delete Avatar</DialogTitle>
            <DialogDescription>
              This will permanently remove the avatar from your platform.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                {deletingAvatar?.name}
              </span>
              ? This action cannot be undone.
            </p>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button
              onClick={() => {
                setIsDeleteModalOpen(false);
                setDeletingAvatar(null);
              }}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (deletingAvatar) {
                  handleDeleteAvatar(deletingAvatar.id, deletingAvatar.name);
                  setIsDeleteModalOpen(false);
                  setDeletingAvatar(null);
                }
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
