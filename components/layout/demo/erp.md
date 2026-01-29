---
order: 10
title:
  zh-CN: ERP 业务示例
  en-US: ERP Example
---

## zh-CN

包含供应商、商品、销售单、采购单、库存与财务统计的 ERP 业务页面示例。

## en-US

An ERP sample page with suppliers, products, sales, purchases, inventory, and finance.

````jsx
import {
  Layout,
  Menu,
  Breadcrumb,
  Card,
  Table,
  Row,
  Col,
  Button,
  Input,
  Tag,
  Badge,
  Divider,
  Upload,
  Icon,
  Modal,
  Form,
  Select,
  InputNumber,
  DatePicker,
  message,
} from 'antd';
import moment from 'moment';

const { Header, Content, Sider } = Layout;
const { TextArea } = Input;
const { RangePicker } = DatePicker;

const moduleMap = {
  suppliers: '供应商',
  products: '商品',
  sales: '销售单',
  purchases: '采购单',
  inventory: '库存查询',
  finance: '财务统计',
};

const supplierData = [
  {
    key: 's1',
    name: '华北供应链有限公司',
    contact: '王珊',
    phone: '138-0000-1234',
    level: 'A',
    status: 'active',
    address: '北京市朝阳区建国路 88 号',
    note: '主营数码配件，交付稳定',
  },
  {
    key: 's2',
    name: '华东智造',
    contact: '李凯',
    phone: '139-0000-4455',
    level: 'B',
    status: 'pending',
    address: '上海市浦东新区张江高科路 18 号',
    note: '新品导入中，账期 30 天',
  },
  {
    key: 's3',
    name: '华南精品供应',
    contact: '陈婷',
    phone: '137-0000-7788',
    level: 'A',
    status: 'active',
    address: '深圳市南山区科技园 1 号',
    note: 'SKU 选择丰富，支持多平台供货',
  },
];

const productData = [
  {
    key: 'p1',
    name: '蓝牙耳机 Pro',
    sku: 'BT-1001',
    category: '数码',
    price: 199,
    status: 'on',
    specs: ['天猫-黑色-入门装', '京东-白色-标准装'],
    stock: 120,
  },
  {
    key: 'p2',
    name: '智能手环 S',
    sku: 'BR-2040',
    category: '智能穿戴',
    price: 259,
    status: 'off',
    specs: ['拼多多-黑色', '抖音-礼盒装'],
    stock: 42,
  },
  {
    key: 'p3',
    name: '快充充电器 65W',
    sku: 'CH-6500',
    category: '配件',
    price: 149,
    status: 'on',
    specs: ['天猫-白色', '京东-黑色'],
    stock: 260,
  },
];

const salesData = [
  {
    key: 'so1',
    orderNo: 'SO20260101001',
    buyer: '李华',
    channel: '天猫',
    total: 1280,
    status: '待发货',
    salePrice: 1280,
    discountPrice: 1200,
    items: [
      { key: 'so1-1', name: '蓝牙耳机 Pro', qty: 2, price: 399 },
      { key: 'so1-2', name: '快充充电器 65W', qty: 2, price: 149 },
    ],
  },
  {
    key: 'so2',
    orderNo: 'SO20260102008',
    buyer: '赵倩',
    channel: '京东',
    total: 560,
    status: '已发货',
    salePrice: 560,
    discountPrice: 520,
    items: [
      { key: 'so2-1', name: '智能手环 S', qty: 2, price: 259 },
    ],
  },
  {
    key: 'so3',
    orderNo: 'SO20260103016',
    buyer: '田浩',
    channel: '抖音',
    total: 299,
    status: '待支付',
    salePrice: 299,
    discountPrice: 299,
    items: [
      { key: 'so3-1', name: '蓝牙耳机 Pro', qty: 1, price: 299 },
    ],
  },
];

const purchaseData = [
  {
    key: 'po1',
    orderNo: 'PO20260105003',
    supplier: '华北供应链有限公司',
    account: 'A-001',
    total: 5600,
    status: '已确认',
    items: [
      { key: 'po1-1', name: '蓝牙耳机 Pro', qty: 20, price: 150 },
      { key: 'po1-2', name: '快充充电器 65W', qty: 20, price: 80 },
    ],
  },
  {
    key: 'po2',
    orderNo: 'PO20260107002',
    supplier: '华东智造',
    account: 'B-021',
    total: 4200,
    status: '待入库',
    items: [
      { key: 'po2-1', name: '智能手环 S', qty: 30, price: 140 },
    ],
  },
];

const inventoryData = [
  {
    key: 'i1',
    name: '蓝牙耳机 Pro',
    sku: 'BT-1001',
    onHand: 86,
    inTransit: 40,
    shortage: 0,
  },
  {
    key: 'i2',
    name: '智能手环 S',
    sku: 'BR-2040',
    onHand: 12,
    inTransit: 30,
    shortage: 18,
  },
  {
    key: 'i3',
    name: '快充充电器 65W',
    sku: 'CH-6500',
    onHand: 260,
    inTransit: 0,
    shortage: 0,
  },
];

const financeRecords = [
  { key: 'f1', date: '2026-01-02', income: 12000, expense: 8000 },
  { key: 'f2', date: '2026-01-04', income: 9200, expense: 5600 },
  { key: 'f3', date: '2026-01-06', income: 15000, expense: 9800 },
  { key: 'f4', date: '2026-01-09', income: 8300, expense: 4200 },
];

const formatAmount = amount => `¥${amount.toFixed(2)}`;

const parseLineItems = (text) => {
  if (!text) {
    return [];
  }
  return text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line)
    .map((line, index) => {
      const parts = line.split(/[xX*，, ]+/).filter(Boolean);
      const name = parts[0] || '未识别商品';
      const qty = parseInt(parts[1], 10) || 1;
      return {
        key: `line-${index}`,
        name,
        qty,
      };
    });
};

const parsePurchaseText = (text) => {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);
  let account = '';
  let orderNo = '';
  const items = [];
  lines.forEach((line, index) => {
    const accountMatch = line.match(/账号[:：]\s*([^\s,，]+)/);
    if (accountMatch) {
      account = accountMatch[1];
    }
    const orderMatch = line.match(/订单[:：]\s*([^\s,，]+)/);
    if (orderMatch) {
      orderNo = orderMatch[1];
    }
    if (line.includes('账号') || line.includes('订单')) {
      return;
    }
    const parts = line.split(/[xX*，, ]+/).filter(Boolean);
    if (!parts.length) {
      return;
    }
    items.push({
      key: `purchase-${index}`,
      name: parts[0] || '未识别商品',
      qty: parseInt(parts[1], 10) || 1,
    });
  });
  return {
    account,
    orderNo,
    items,
  };
};

class ErpDemo extends React.Component {
  state = {
    activeModule: 'suppliers',
    supplierVisible: false,
    supplierDetail: null,
    productVisible: false,
    productDetail: null,
    productSpecs: [],
    batchCreateVisible: false,
    batchCreateText: '',
    selectedProductKeys: [],
    productKeyword: '',
    salesVisible: false,
    salesDetail: null,
    salesPrice: 0,
    salesDiscount: 0,
    salesRecognitionVisible: false,
    salesRecognitionText: '',
    salesRecognitionItems: [],
    salesCreateVisible: false,
    purchaseVisible: false,
    purchaseDetail: null,
    purchaseRecognitionVisible: false,
    purchaseRecognitionText: '',
    purchaseRecognitionItems: [],
    purchaseRecognitionAccount: '',
    purchaseRecognitionOrder: '',
    supplierKeyword: '',
    salesKeyword: '',
    purchaseKeyword: '',
    inventoryKeyword: '',
    financeRange: [],
  }

  handleMenuClick = ({ key }) => {
    this.setState({ activeModule: key });
  }

  showSupplierDetail = record => {
    this.setState({ supplierVisible: true, supplierDetail: record });
  }

  showProductDetail = record => {
    this.setState({
      productVisible: true,
      productDetail: record,
      productSpecs: record.specs,
    });
  }

  showSalesDetail = record => {
    this.setState({
      salesVisible: true,
      salesDetail: record,
      salesPrice: record.salePrice,
      salesDiscount: record.discountPrice,
    });
  }

  showPurchaseDetail = record => {
    this.setState({
      purchaseVisible: true,
      purchaseDetail: record,
    });
  }

  handleBatchCreate = () => {
    this.setState({ batchCreateVisible: true });
  }

  handleBatchCreateOk = () => {
    const { batchCreateText } = this.state;
    const count = batchCreateText.split('\n').filter(line => line.trim()).length;
    if (!count) {
      message.warning('请先录入商品数据');
      return;
    }
    message.success(`已批量创建 ${count} 个商品`);
    this.setState({ batchCreateVisible: false, batchCreateText: '' });
  }

  handleBatchCreateCancel = () => {
    this.setState({ batchCreateVisible: false });
  }

  handleProductBatch = (actionText) => {
    const { selectedProductKeys } = this.state;
    if (!selectedProductKeys.length) {
      message.warning('请先选择商品');
      return;
    }
    message.success(`已${actionText} ${selectedProductKeys.length} 个商品`);
    this.setState({ selectedProductKeys: [] });
  }

  handleSalesRecognition = () => {
    const { salesRecognitionText } = this.state;
    const items = parseLineItems(salesRecognitionText);
    this.setState({ salesRecognitionItems: items });
  }

  handlePurchaseRecognition = () => {
    const { purchaseRecognitionText } = this.state;
    const result = parsePurchaseText(purchaseRecognitionText);
    this.setState({
      purchaseRecognitionItems: result.items,
      purchaseRecognitionAccount: result.account,
      purchaseRecognitionOrder: result.orderNo,
    });
  }

  renderSuppliers() {
    const { supplierVisible, supplierDetail, supplierKeyword } = this.state;
    const keyword = supplierKeyword.trim();
    const dataSource = supplierData.filter(item =>
      !keyword || item.name.includes(keyword) || item.contact.includes(keyword)
    );
    const columns = [
      {
        title: '供应商',
        dataIndex: 'name',
      },
      {
        title: '联系人',
        dataIndex: 'contact',
      },
      {
        title: '电话',
        dataIndex: 'phone',
      },
      {
        title: '等级',
        dataIndex: 'level',
      },
      {
        title: '状态',
        dataIndex: 'status',
        render: status => (
          <Badge status={status === 'active' ? 'success' : 'processing'} text={status === 'active' ? '合作中' : '待审核'} />
        ),
      },
      {
        title: '操作',
        render: (text, record) => <a onClick={() => this.showSupplierDetail(record)}>详情</a>,
      },
    ];
    return (
      <div>
        <div className="toolbar">
          <div className="left">
            <Input.Search
              placeholder="搜索供应商/联系人"
              style={{ width: 220 }}
              onSearch={value => this.setState({ supplierKeyword: value })}
              onChange={e => this.setState({ supplierKeyword: e.target.value })}
              allowClear
            />
          </div>
          <div className="right">
            <Button type="primary" icon="plus" onClick={() => message.info('进入新增供应商流程')}>
              新增供应商
            </Button>
          </div>
        </div>
        <Table columns={columns} dataSource={dataSource} pagination={false} />
        <Modal
          visible={supplierVisible}
          title="供应商详情"
          onCancel={() => this.setState({ supplierVisible: false })}
          onOk={() => this.setState({ supplierVisible: false })}
        >
          {supplierDetail ? (
            <Form layout="vertical">
              <Form.Item label="供应商名称">{supplierDetail.name}</Form.Item>
              <Form.Item label="联系人">{supplierDetail.contact}</Form.Item>
              <Form.Item label="联系电话">{supplierDetail.phone}</Form.Item>
              <Form.Item label="地址">{supplierDetail.address}</Form.Item>
              <Form.Item label="备注">{supplierDetail.note}</Form.Item>
            </Form>
          ) : null}
        </Modal>
      </div>
    );
  }

  renderProducts() {
    const {
      productVisible,
      productDetail,
      productSpecs,
      selectedProductKeys,
      batchCreateVisible,
      batchCreateText,
      productKeyword,
    } = this.state;
    const keyword = productKeyword.trim();
    const dataSource = productData.filter(item =>
      !keyword || item.name.includes(keyword) || item.sku.includes(keyword)
    );
    const rowSelection = {
      selectedRowKeys: selectedProductKeys,
      onChange: keys => this.setState({ selectedProductKeys: keys }),
    };
    const columns = [
      {
        title: '商品',
        dataIndex: 'name',
      },
      {
        title: 'SKU',
        dataIndex: 'sku',
      },
      {
        title: '类目',
        dataIndex: 'category',
      },
      {
        title: '销售规格',
        dataIndex: 'specs',
        render: specs => specs.map(spec => <Tag key={spec}>{spec}</Tag>),
      },
      {
        title: '状态',
        dataIndex: 'status',
        render: status => (
          <Tag color={status === 'on' ? 'green' : 'volcano'}>
            {status === 'on' ? '上架' : '下架'}
          </Tag>
        ),
      },
      {
        title: '操作',
        render: (text, record) => <a onClick={() => this.showProductDetail(record)}>详情</a>,
      },
    ];
    return (
      <div>
        <div className="toolbar">
          <div className="left">
            <Input.Search
              placeholder="搜索商品/sku"
              style={{ width: 220 }}
              allowClear
              onSearch={value => this.setState({ productKeyword: value })}
              onChange={e => this.setState({ productKeyword: e.target.value })}
            />
            <Button icon="plus" onClick={this.handleBatchCreate}>
              批量创建
            </Button>
            <Button onClick={() => this.handleProductBatch('上架')}>上架</Button>
            <Button onClick={() => this.handleProductBatch('下架')}>下架</Button>
          </div>
          <div className="right">
            <Button type="primary" icon="link" onClick={() => message.success('已同步平台规格')}>
              同步平台规格
            </Button>
          </div>
        </div>
        <Table rowSelection={rowSelection} columns={columns} dataSource={dataSource} pagination={false} />
        <Modal
          visible={productVisible}
          title="商品详情"
          onCancel={() => this.setState({ productVisible: false })}
          onOk={() => this.setState({ productVisible: false })}
        >
          {productDetail ? (
            <Form layout="vertical">
              <Form.Item label="商品名称">{productDetail.name}</Form.Item>
              <Form.Item label="SKU">{productDetail.sku}</Form.Item>
              <Form.Item label="库存">{productDetail.stock}</Form.Item>
              <Form.Item label="关联平台销售规格">
                <Select
                  mode="tags"
                  value={productSpecs}
                  tokenSeparators={[',', '，']}
                  style={{ width: '100%' }}
                  onChange={value => this.setState({ productSpecs: value })}
                />
              </Form.Item>
            </Form>
          ) : null}
        </Modal>
        <Modal
          visible={batchCreateVisible}
          title="批量创建商品"
          okText="导入"
          onOk={this.handleBatchCreateOk}
          onCancel={this.handleBatchCreateCancel}
        >
          <p className="tag-muted">示例：商品A, SKU001, 199</p>
          <TextArea
            rows={4}
            value={batchCreateText}
            onChange={e => this.setState({ batchCreateText: e.target.value })}
            placeholder="每行一条商品信息"
          />
        </Modal>
      </div>
    );
  }

  renderSales() {
    const {
      salesVisible,
      salesDetail,
      salesPrice,
      salesDiscount,
      salesRecognitionVisible,
      salesRecognitionItems,
      salesRecognitionText,
      salesCreateVisible,
      salesKeyword,
    } = this.state;
    const uploadProps = {
      accept: '.xlsx,.xls',
      showUploadList: false,
      beforeUpload: (file) => {
        message.success(`已读取 ${file.name}`);
        return false;
      },
    };
    const keyword = salesKeyword.trim();
    const dataSource = salesData.filter(item =>
      !keyword || item.orderNo.includes(keyword) || item.buyer.includes(keyword)
    );
    const columns = [
      {
        title: '销售单号',
        dataIndex: 'orderNo',
      },
      {
        title: '买家',
        dataIndex: 'buyer',
      },
      {
        title: '渠道',
        dataIndex: 'channel',
      },
      {
        title: '金额',
        dataIndex: 'total',
        render: value => formatAmount(value),
      },
      {
        title: '状态',
        dataIndex: 'status',
        render: status => <Tag color={status === '已发货' ? 'green' : 'gold'}>{status}</Tag>,
      },
      {
        title: '操作',
        render: (text, record) => <a onClick={() => this.showSalesDetail(record)}>详情</a>,
      },
    ];
    const itemColumns = [
      { title: '商品', dataIndex: 'name' },
      { title: '数量', dataIndex: 'qty' },
      { title: '单价', dataIndex: 'price', render: value => formatAmount(value) },
    ];
    return (
      <div>
        <div className="toolbar">
          <div className="left">
            <Input.Search
              placeholder="搜索销售单/买家"
              style={{ width: 220 }}
              allowClear
              onSearch={value => this.setState({ salesKeyword: value })}
              onChange={e => this.setState({ salesKeyword: e.target.value })}
            />
            <Upload {...uploadProps}>
              <Button icon="upload">Excel 导入</Button>
            </Upload>
            <Button onClick={() => this.setState({ salesCreateVisible: true })}>新增销售单</Button>
            <Button type="primary" onClick={() => this.setState({ salesRecognitionVisible: true })}>
              文本识别
            </Button>
          </div>
        </div>
        <Table columns={columns} dataSource={dataSource} pagination={false} />
        <Modal
          visible={salesVisible}
          title="销售单详情"
          onCancel={() => this.setState({ salesVisible: false })}
          onOk={() => {
            message.success('销售价已更新');
            this.setState({ salesVisible: false });
          }}
        >
          {salesDetail ? (
            <div>
              <Form layout="vertical">
                <Form.Item label="销售单号">{salesDetail.orderNo}</Form.Item>
                <Form.Item label="销售价">
                  <InputNumber
                    min={0}
                    value={salesPrice}
                    onChange={value => this.setState({ salesPrice: value })}
                    style={{ width: '100%' }}
                    formatter={value => `¥ ${value}`}
                  />
                </Form.Item>
                <Form.Item label="优惠价">
                  <InputNumber
                    min={0}
                    value={salesDiscount}
                    onChange={value => this.setState({ salesDiscount: value })}
                    style={{ width: '100%' }}
                    formatter={value => `¥ ${value}`}
                  />
                </Form.Item>
              </Form>
              <Divider />
              <Table columns={itemColumns} dataSource={salesDetail.items} pagination={false} size="small" />
            </div>
          ) : null}
        </Modal>
        <Modal
          visible={salesRecognitionVisible}
          title="文本识别销售单"
          okText="生成销售单"
          onOk={() => {
            message.success('已生成销售单');
            this.setState({ salesRecognitionVisible: false });
          }}
          onCancel={() => this.setState({ salesRecognitionVisible: false })}
        >
          <TextArea
            rows={4}
            value={salesRecognitionText}
            onChange={e => this.setState({ salesRecognitionText: e.target.value })}
            placeholder="示例：蓝牙耳机 Pro x2"
          />
          <Button style={{ marginTop: 8 }} onClick={this.handleSalesRecognition}>
            识别
          </Button>
          <Table
            style={{ marginTop: 12 }}
            columns={[{ title: '商品', dataIndex: 'name' }, { title: '数量', dataIndex: 'qty' }]}
            dataSource={salesRecognitionItems}
            pagination={false}
            size="small"
          />
        </Modal>
        <Modal
          visible={salesCreateVisible}
          title="新增销售单"
          okText="提交"
          onOk={() => {
            message.success('销售单已提交');
            this.setState({ salesCreateVisible: false });
          }}
          onCancel={() => this.setState({ salesCreateVisible: false })}
        >
          <Form layout="vertical">
            <Form.Item label="买家">
              <Input placeholder="请输入买家名称" />
            </Form.Item>
            <Form.Item label="渠道">
              <Select placeholder="请选择渠道">
                <Select.Option value="天猫">天猫</Select.Option>
                <Select.Option value="京东">京东</Select.Option>
                <Select.Option value="抖音">抖音</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item label="商品清单">
              <TextArea rows={3} placeholder="商品A x1, 商品B x2" />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    );
  }

  renderPurchases() {
    const {
      purchaseVisible,
      purchaseDetail,
      purchaseRecognitionVisible,
      purchaseRecognitionText,
      purchaseRecognitionItems,
      purchaseRecognitionAccount,
      purchaseRecognitionOrder,
      purchaseKeyword,
    } = this.state;
    const keyword = purchaseKeyword.trim();
    const dataSource = purchaseData.filter(item =>
      !keyword || item.orderNo.includes(keyword) || item.supplier.includes(keyword)
    );
    const columns = [
      { title: '采购单号', dataIndex: 'orderNo' },
      { title: '供应商', dataIndex: 'supplier' },
      { title: '账号', dataIndex: 'account' },
      { title: '金额', dataIndex: 'total', render: value => formatAmount(value) },
      { title: '状态', dataIndex: 'status', render: status => <Tag color="blue">{status}</Tag> },
      { title: '操作', render: (text, record) => <a onClick={() => this.showPurchaseDetail(record)}>详情</a> },
    ];
    const itemColumns = [
      { title: '商品', dataIndex: 'name' },
      { title: '数量', dataIndex: 'qty' },
      { title: '采购价', dataIndex: 'price', render: value => formatAmount(value) },
    ];
    return (
      <div>
        <div className="toolbar">
          <div className="left">
            <Input.Search
              placeholder="搜索采购单/供应商"
              style={{ width: 220 }}
              allowClear
              onSearch={value => this.setState({ purchaseKeyword: value })}
              onChange={e => this.setState({ purchaseKeyword: e.target.value })}
            />
            <Button onClick={() => message.success('已新增采购单')}>新增采购单</Button>
            <Button type="primary" onClick={() => this.setState({ purchaseRecognitionVisible: true })}>
              文本识别
            </Button>
          </div>
        </div>
        <Table columns={columns} dataSource={dataSource} pagination={false} />
        <Modal
          visible={purchaseVisible}
          title="采购单详情"
          onCancel={() => this.setState({ purchaseVisible: false })}
          onOk={() => this.setState({ purchaseVisible: false })}
        >
          {purchaseDetail ? (
            <div>
              <Form layout="vertical">
                <Form.Item label="采购单号">{purchaseDetail.orderNo}</Form.Item>
                <Form.Item label="供应商">{purchaseDetail.supplier}</Form.Item>
                <Form.Item label="账号">{purchaseDetail.account}</Form.Item>
              </Form>
              <Divider />
              <Table columns={itemColumns} dataSource={purchaseDetail.items} pagination={false} size="small" />
            </div>
          ) : null}
        </Modal>
        <Modal
          visible={purchaseRecognitionVisible}
          title="文本识别采购单"
          okText="生成采购单"
          onOk={() => {
            message.success('已生成采购单');
            this.setState({ purchaseRecognitionVisible: false });
          }}
          onCancel={() => this.setState({ purchaseRecognitionVisible: false })}
        >
          <TextArea
            rows={4}
            value={purchaseRecognitionText}
            onChange={e => this.setState({ purchaseRecognitionText: e.target.value })}
            placeholder="示例：账号: A-001 订单: PO20260105"
          />
          <Button style={{ marginTop: 8 }} onClick={this.handlePurchaseRecognition}>
            识别
          </Button>
          <Divider />
          <p>账号：{purchaseRecognitionAccount || '-'}</p>
          <p>订单：{purchaseRecognitionOrder || '-'}</p>
          <Table
            columns={[{ title: '商品', dataIndex: 'name' }, { title: '数量', dataIndex: 'qty' }]}
            dataSource={purchaseRecognitionItems}
            pagination={false}
            size="small"
          />
        </Modal>
      </div>
    );
  }

  renderInventory() {
    const { inventoryKeyword } = this.state;
    const keyword = inventoryKeyword.trim();
    const dataSource = inventoryData.filter(item =>
      !keyword || item.name.includes(keyword) || item.sku.includes(keyword)
    );
    const columns = [
      { title: '商品', dataIndex: 'name' },
      { title: 'SKU', dataIndex: 'sku' },
      { title: '在库', dataIndex: 'onHand' },
      { title: '在途', dataIndex: 'inTransit' },
      {
        title: '缺货',
        dataIndex: 'shortage',
        render: value => (
          <Badge status={value > 0 ? 'error' : 'success'} text={value > 0 ? value : '无'} />
        ),
      },
    ];
    return (
      <div>
        <div className="toolbar">
          <div className="left">
            <Input.Search
              placeholder="搜索商品/sku"
              style={{ width: 220 }}
              allowClear
              onSearch={value => this.setState({ inventoryKeyword: value })}
              onChange={e => this.setState({ inventoryKeyword: e.target.value })}
            />
          </div>
        </div>
        <Table columns={columns} dataSource={dataSource} pagination={false} />
      </div>
    );
  }

  renderFinance() {
    const { financeRange } = this.state;
    const [start, end] = financeRange;
    const filtered = financeRecords.filter(record => {
      if (!start || !end) {
        return true;
      }
      const current = moment(record.date, 'YYYY-MM-DD');
      return current.isSameOrAfter(start, 'day') && current.isSameOrBefore(end, 'day');
    });
    const totals = filtered.reduce(
      (acc, item) => ({
        income: acc.income + item.income,
        expense: acc.expense + item.expense,
      }),
      { income: 0, expense: 0 }
    );
    const profit = totals.income - totals.expense;
    return (
      <div>
        <div className="toolbar">
          <div className="left">
            <RangePicker onChange={dates => this.setState({ financeRange: dates || [] })} />
          </div>
        </div>
        <Row gutter={16}>
          <Col span={8}>
            <Card className="summary-card">
              <div className="amount">{formatAmount(totals.income)}</div>
              <div>收入</div>
            </Card>
          </Col>
          <Col span={8}>
            <Card className="summary-card">
              <div className="amount">{formatAmount(totals.expense)}</div>
              <div>支出</div>
            </Card>
          </Col>
          <Col span={8}>
            <Card className="summary-card">
              <div className="amount">{formatAmount(profit)}</div>
              <div>净收益</div>
            </Card>
          </Col>
        </Row>
        <Divider />
        <Table
          columns={[
            { title: '日期', dataIndex: 'date' },
            { title: '收入', dataIndex: 'income', render: value => formatAmount(value) },
            { title: '支出', dataIndex: 'expense', render: value => formatAmount(value) },
          ]}
          dataSource={filtered}
          pagination={false}
          size="small"
        />
      </div>
    );
  }

  renderModuleContent() {
    const { activeModule } = this.state;
    if (activeModule === 'suppliers') {
      return this.renderSuppliers();
    }
    if (activeModule === 'products') {
      return this.renderProducts();
    }
    if (activeModule === 'sales') {
      return this.renderSales();
    }
    if (activeModule === 'purchases') {
      return this.renderPurchases();
    }
    if (activeModule === 'inventory') {
      return this.renderInventory();
    }
    return this.renderFinance();
  }

  render() {
    const { activeModule } = this.state;
    return (
      <Layout className="erp-layout">
        <Sider width={220}>
          <div className="erp-logo">ERP 控制台</div>
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[activeModule]}
            onClick={this.handleMenuClick}
          >
            <Menu.Item key="suppliers">
              <Icon type="team" />
              供应商
            </Menu.Item>
            <Menu.Item key="products">
              <Icon type="appstore" />
              商品
            </Menu.Item>
            <Menu.Item key="sales">
              <Icon type="shop" />
              销售单
            </Menu.Item>
            <Menu.Item key="purchases">
              <Icon type="file" />
              采购单
            </Menu.Item>
            <Menu.Item key="inventory">
              <Icon type="inbox" />
              库存查询
            </Menu.Item>
            <Menu.Item key="finance">
              <Icon type="bar-chart" />
              财务统计
            </Menu.Item>
          </Menu>
        </Sider>
        <Layout>
          <Header className="erp-header">
            <div className="erp-header-title">智慧 ERP</div>
            <div className="erp-header-extra">
              <Badge count={5} className="erp-badge">
                <Icon type="notification" className="erp-header-icon" />
              </Badge>
              <span className="erp-user">运营负责人</span>
            </div>
          </Header>
          <Content style={{ margin: '16px' }}>
            <Breadcrumb style={{ margin: '16px 0' }}>
              <Breadcrumb.Item>ERP</Breadcrumb.Item>
              <Breadcrumb.Item>{moduleMap[activeModule]}</Breadcrumb.Item>
            </Breadcrumb>
            <div className="erp-content">{this.renderModuleContent()}</div>
          </Content>
        </Layout>
      </Layout>
    );
  }
}

ReactDOM.render(<ErpDemo />, mountNode);
````

````css
#components-layout-demo-erp .erp-layout {
  min-height: 700px;
  background: #f0f2f5;
}

#components-layout-demo-erp .erp-logo {
  height: 32px;
  margin: 16px;
  line-height: 32px;
  text-align: center;
  color: #fff;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

#components-layout-demo-erp .erp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
}

#components-layout-demo-erp .erp-header-title {
  font-size: 16px;
  font-weight: 500;
}

#components-layout-demo-erp .erp-header-extra {
  display: flex;
  align-items: center;
}

#components-layout-demo-erp .erp-header-icon {
  font-size: 16px;
  margin-right: 12px;
}

#components-layout-demo-erp .erp-user {
  color: rgba(0, 0, 0, 0.65);
}

#components-layout-demo-erp .erp-content {
  background: #fff;
  padding: 24px;
  min-height: 540px;
}

#components-layout-demo-erp .toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

#components-layout-demo-erp .toolbar .left,
#components-layout-demo-erp .toolbar .right {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

#components-layout-demo-erp .toolbar .left > *,
#components-layout-demo-erp .toolbar .right > * {
  margin-right: 8px;
  margin-bottom: 8px;
}

#components-layout-demo-erp .summary-card {
  text-align: center;
}

#components-layout-demo-erp .summary-card .amount {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 4px;
}

#components-layout-demo-erp .tag-muted {
  color: rgba(0, 0, 0, 0.45);
  margin-bottom: 8px;
}
````
