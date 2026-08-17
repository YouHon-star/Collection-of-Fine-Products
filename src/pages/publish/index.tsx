// @title 添加
import { useCallback, useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { Image } from '@tarojs/components'
import { useDidShow } from '@tarojs/taro'
import { selectMediaFiles, uploadToSupabase, type FileInput, type MiniProgramFileInput } from '@/utils/upload'
import { supabase } from '@/client/supabase'
import { submitActivity, getPendingActivitiesByUser } from '@/db/pendingActivities'
import type { PendingActivity } from '@/types'

const CURRENT_USER = 'guest'

const statusMap: Record<string, string> = {
  pending: '待审核',
  approved: '已通过',
  rejected: '已驳回'
}

const statusColor: Record<string, string> = {
  pending: 'text-orange-500',
  approved: 'text-green-500',
  rejected: 'text-red-500'
}

function getPreviewSrc(file: FileInput): string {
  if (Taro.getEnv() === Taro.ENV_TYPE.WEB) {
    return URL.createObjectURL(file as File)
  }
  return (file as MiniProgramFileInput).tempFilePath
}

export default function PublishPage() {
  const [title, setTitle] = useState('')
  const [organizer, setOrganizer] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const [fee, setFee] = useState('')
  const [coverFile, setCoverFile] = useState<FileInput | null>(null)
  const [coverPreview, setCoverPreview] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submissions, setSubmissions] = useState<PendingActivity[]>([])

  const loadSubmissions = useCallback(async () => {
    const list = await getPendingActivitiesByUser(CURRENT_USER)
    setSubmissions(list)
  }, [])

  useEffect(() => {
    loadSubmissions()
  }, [loadSubmissions])

  useDidShow(() => {
    loadSubmissions()
  })

  const handleInput = (e: any, key: 'title' | 'organizer' | 'description' | 'location' | 'fee') => {
    const ev = e as any
    const value = ev.detail?.value ?? ev.target?.value ?? ''
    if (key === 'title') setTitle(value)
    if (key === 'organizer') setOrganizer(value)
    if (key === 'description') setDescription(value)
    if (key === 'location') setLocation(value)
    if (key === 'fee') setFee(value)
  }

  const handleChooseCover = async () => {
    const files = await selectMediaFiles({ count: 1, mediaType: ['image'] })
    if (!files?.length) return
    setCoverFile(files[0])
    setCoverPreview(getPreviewSrc(files[0]))
  }

  const handleSubmit = async () => {
    if (!title.trim() || !organizer.trim() || !description.trim() || !location.trim() || !fee.trim() || !coverFile) {
      Taro.showToast({ title: '请填写完整活动信息并上传封面图', icon: 'none' })
      return
    }

    setSubmitting(true)

    let imageUrl = coverPreview
    const uploadResult = await uploadToSupabase(coverFile, { bucket: 'activity-images', userId: CURRENT_USER })
    if (uploadResult.success && uploadResult.data?.path) {
      const publicUrl = supabase.storage.from('activity-images').getPublicUrl(uploadResult.data.path).data.publicUrl
      imageUrl = publicUrl
    }

    await submitActivity({
      title: title.trim(),
      organizer: organizer.trim(),
      description: description.trim(),
      location: location.trim(),
      fee: Number(fee),
      imageUrl,
      submittedBy: CURRENT_USER
    })

    setSubmitting(false)
    Taro.showToast({ title: '已提交，等待管理员审核', icon: 'success' })

    setTitle('')
    setOrganizer('')
    setDescription('')
    setLocation('')
    setFee('')
    setCoverFile(null)
    setCoverPreview('')
    loadSubmissions()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-warm px-4 pb-12 pt-12">
        <div className="text-2xl font-bold text-white">发布活动</div>
        <div className="text-sm text-white/90">填写活动信息，审核通过后即可展示</div>
      </div>

      <div className="-mt-6 px-4">
        <div className="rounded-3xl bg-card p-5 shadow-lg">
          <div className="mb-1 text-base font-bold text-foreground">封面图</div>
          <div className="mb-1 text-xs text-muted-foreground">请上传活动封面图片</div>
          <div
            className="mb-5 mt-3 flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-border bg-secondary"
            onClick={handleChooseCover}
          >
            {coverPreview ? (
              <Image className="h-full w-full" src={coverPreview} mode="aspectFill" />
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="i-mdi-image-plus text-5xl text-muted-foreground" />
                <div className="text-sm text-muted-foreground">点击上传封面图</div>
              </div>
            )}
          </div>

          <div className="mb-4">
            <div className="mb-1 text-base font-bold text-foreground">
              活动名称<span className="text-red-500">*</span>
            </div>
            <input
              className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-base text-foreground outline-none"
              placeholder="请输入活动名称"
              value={title}
              onInput={(e) => handleInput(e, 'title')}
            />
          </div>

          <div className="mb-4">
            <div className="mb-1 text-base font-bold text-foreground">
              主办方<span className="text-red-500">*</span>
            </div>
            <input
              className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-base text-foreground outline-none"
              placeholder="请输入主办方名称"
              value={organizer}
              onInput={(e) => handleInput(e, 'organizer')}
            />
          </div>

          <div className="mb-4">
            <div className="mb-1 text-base font-bold text-foreground">
              活动地址<span className="text-red-500">*</span>
            </div>
            <input
              className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-base text-foreground outline-none"
              placeholder="请输入活动地址"
              value={location}
              onInput={(e) => handleInput(e, 'location')}
            />
          </div>

          <div className="mb-4">
            <div className="mb-1 text-base font-bold text-foreground">
              活动价格（元）<span className="text-red-500">*</span>
            </div>
            <input
              className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-base text-foreground outline-none"
              type="number"
              placeholder="0 表示免费"
              value={fee}
              onInput={(e) => handleInput(e, 'fee')}
            />
          </div>

          <div className="mb-4">
            <div className="mb-1 text-base font-bold text-foreground">
              活动描述<span className="text-red-500">*</span>
            </div>
            <textarea
              className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-base text-foreground outline-none"
              placeholder="请输入活动详情描述"
              value={description}
              onInput={(e) => handleInput(e, 'description')}
            />
          </div>

          <button
            type="button"
            disabled={submitting}
            className="w-full flex items-center justify-center leading-none break-keep rounded-xl bg-primary"
            onClick={handleSubmit}
          >
            <div className="py-4 text-xl font-medium text-primary-foreground">{submitting ? '提交中...' : '提交审核'}</div>
          </button>
        </div>
      </div>

      <div className="px-4 py-6 pb-24">
        <div className="mb-4 text-xl font-bold text-foreground">我的发布记录</div>
        {submissions.length === 0 && (
          <div className="rounded-2xl bg-card py-12 text-center shadow-sm">
            <div className="i-mdi-file-document-edit-outline mx-auto mb-3 text-5xl text-muted-foreground" />
            <div className="text-base text-muted-foreground">暂无发布记录</div>
          </div>
        )}
        <div className="space-y-4">
          {submissions.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-2xl bg-card shadow-sm">
              <div className="flex p-4">
                <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
                  <Image className="h-full w-full" src={item.imageUrl} mode="aspectFill" />
                </div>
                <div className="ml-4 flex-1">
                  <div className="mb-1 line-clamp-1 text-lg font-bold text-foreground">{item.title}</div>
                  <div className="mb-1 text-sm text-muted-foreground">{item.organizer}</div>
                  <div className="line-clamp-1 text-sm text-muted-foreground">{item.location}</div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border px-4 py-3">
                <div className="text-sm text-muted-foreground">提交时间：{item.submittedAt}</div>
                <div className={`text-sm font-medium ${statusColor[item.status]}`}>{statusMap[item.status]}</div>
              </div>
              {item.status === 'rejected' && item.rejectReason && (
                <div className="border-t border-border px-4 py-3 text-sm text-red-500">驳回原因：{item.rejectReason}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
